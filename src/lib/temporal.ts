import type { AnniversaryItem } from "@/config/couple";

type TemporalNamespace = typeof import("temporal-polyfill").Temporal;

declare global {
  interface Window {
    Temporal?: TemporalNamespace;
  }
}

type GlobalWithTemporal = typeof globalThis & {
  Temporal?: TemporalNamespace;
};

let temporalPromise: Promise<TemporalNamespace> | null = null;

/**
 * Feature-detect native Temporal API and dynamically load temporal-polyfill only when missing.
 */
export async function ensureTemporal(): Promise<TemporalNamespace> {
  const g = globalThis as GlobalWithTemporal;
  if (typeof g.Temporal !== "undefined") {
    return g.Temporal;
  }
  if (!temporalPromise) {
    temporalPromise = import("temporal-polyfill").then((mod) => {
      g.Temporal = mod.Temporal;
      return mod.Temporal;
    });
  }
  return temporalPromise;
}

export interface LoveElapsed {
  isFuture: boolean;
  totalDays: number;
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedSummary: string;
  isoDuration: string;
}

export interface ComputedMilestone {
  id: string;
  title: string;
  targetDate: string;
  daysRemaining: number;
  isToday: boolean;
  progressPercent: number;
  kind: "day-count" | "anniversary" | "birthday";
  subtitle: string;
}

function getSafeTimeZone(preferred?: string): string {
  if (preferred) {
    try {
      Intl.DateTimeFormat(undefined, { timeZone: preferred });
      return preferred;
    } catch {
      // Fallback to system time zone
    }
  }
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai";
}

export function computeLoveElapsed(
  Temporal: TemporalNamespace,
  dateStr: string,
  timeStr = "00:00:00",
  preferredTz?: string,
): LoveElapsed {
  const tz = getSafeTimeZone(preferredTz);
  const now = Temporal.Now.zonedDateTimeISO(tz);
  const start = Temporal.PlainDate.from(dateStr)
    .toPlainDateTime(timeStr)
    .toZonedDateTime(tz);

  const rawDiff = now.since(start, { largestUnit: "year", smallestUnit: "second" });
  const isFuture = rawDiff.sign < 0;

  const calendarDuration = isFuture
    ? now.until(start, { largestUnit: "year", smallestUnit: "second" })
    : rawDiff;

  const dayDuration = isFuture
    ? now.until(start, { largestUnit: "day", smallestUnit: "day" })
    : now.since(start, { largestUnit: "day", smallestUnit: "day" });

  let formattedSummary: string;
  try {
    const summaryDuration = isFuture
      ? now.until(start, { largestUnit: "year", smallestUnit: "day" })
      : now.since(start, { largestUnit: "year", smallestUnit: "day" });
    formattedSummary = summaryDuration.toLocaleString("zh-CN", { style: "long" });
  } catch {
    formattedSummary = `${calendarDuration.years}年${calendarDuration.months}个月${calendarDuration.days}天`;
  }

  return {
    isFuture,
    totalDays: Math.abs(dayDuration.days),
    years: Math.abs(calendarDuration.years),
    months: Math.abs(calendarDuration.months),
    days: Math.abs(calendarDuration.days),
    hours: Math.abs(calendarDuration.hours),
    minutes: Math.abs(calendarDuration.minutes),
    seconds: Math.abs(calendarDuration.seconds),
    formattedSummary,
    isoDuration: calendarDuration.toString(),
  };
}

export function computeUpcomingMilestones(
  Temporal: TemporalNamespace,
  firstMeetDate: string,
  anniversaries: AnniversaryItem[],
  preferredTz?: string,
): ComputedMilestone[] {
  const tz = getSafeTimeZone(preferredTz);
  const today = Temporal.Now.plainDateISO(tz);
  const start = Temporal.PlainDate.from(firstMeetDate);
  const daysTogether = today.since(start, { largestUnit: "day" }).days;

  const results: ComputedMilestone[] = [];

  // 1. Next iconic day-count milestone (100, 200, 365, 520, 1000, 1314, 1500, 2000...)
  const iconicDays = [100, 200, 300, 365, 520, 730, 1000, 1314, 1500, 2000, 3000, 3650];
  let nextDayTarget = iconicDays.find((d) => d >= Math.max(0, daysTogether));
  if (!nextDayTarget) {
    nextDayTarget = Math.ceil((daysTogether + 1) / 500) * 500;
  }
  const prevTargetIndex = iconicDays.indexOf(nextDayTarget) - 1;
  const prevTarget = prevTargetIndex >= 0 ? iconicDays[prevTargetIndex] : Math.max(0, nextDayTarget - 500);
  const milestoneDate = start.add({ days: nextDayTarget });
  const daysRemaining = today.until(milestoneDate, { largestUnit: "day" }).days;
  const span = Math.max(1, nextDayTarget - prevTarget);
  const progress = Math.min(100, Math.max(0, Math.round(((daysTogether - prevTarget) / span) * 100)));

  results.push({
    id: `day-${nextDayTarget}`,
    title: `相恋第 ${nextDayTarget} 天`,
    targetDate: milestoneDate.toString(),
    daysRemaining: Math.max(0, daysRemaining),
    isToday: daysRemaining === 0,
    progressPercent: daysRemaining === 0 ? 100 : progress,
    kind: "day-count",
    subtitle: `距离下一个整百纪念还剩 ${Math.max(0, daysRemaining)} 天`,
  });

  // 2. Recurring annual anniversaries & birthdays
  for (const item of anniversaries) {
    const base = Temporal.PlainDate.from(item.date);
    let candidate = Temporal.PlainDate.from({
      year: today.year,
      month: base.month,
      day: Math.min(base.day, Temporal.PlainYearMonth.from({ year: today.year, month: base.month }).daysInMonth),
    });

    if (Temporal.PlainDate.compare(candidate, today) < 0) {
      const nextYear = today.year + 1;
      candidate = Temporal.PlainDate.from({
        year: nextYear,
        month: base.month,
        day: Math.min(base.day, Temporal.PlainYearMonth.from({ year: nextYear, month: base.month }).daysInMonth),
      });
    }

    const remaining = today.until(candidate, { largestUnit: "day" }).days;
    const prevOccurrence = candidate.subtract({ years: 1 });
    const yearSpan = Math.max(1, prevOccurrence.until(candidate, { largestUnit: "day" }).days);
    const elapsedInCycle = prevOccurrence.until(today, { largestUnit: "day" }).days;
    const pct = remaining === 0 ? 100 : Math.min(99, Math.max(2, Math.round((elapsedInCycle / yearSpan) * 100)));
    const yearsCount = candidate.year - base.year;

    results.push({
      id: item.id,
      title:
        item.kind === "anniversary" && yearsCount > 0
          ? `${item.title} (${yearsCount} 周年)`
          : item.title,
      targetDate: candidate.toString(),
      daysRemaining: remaining,
      isToday: remaining === 0,
      progressPercent: pct,
      kind: item.kind,
      subtitle: item.note,
    });
  }

  return results.sort((a, b) => a.daysRemaining - b.daysRemaining);
}
