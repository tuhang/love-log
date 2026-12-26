import { motion, useReducedMotion } from "motion/react";
import { Cake, CalendarHeart } from "@phosphor-icons/react";
import type { ComputedMilestone } from "@/lib/temporal";

interface MilestonePanoramaProps {
  milestones: ComputedMilestone[];
}

function OrbitalRing({ percent }: { percent: number }) {
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, percent));
  const offset = circumference * (1 - clamped / 100);
  const angleRad = ((clamped / 100) * 360 - 90) * (Math.PI / 180);
  const dotX = 80 + radius * Math.cos(angleRad);
  const dotY = 80 + radius * Math.sin(angleRad);

  return (
    <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 160 160"
        className="h-full w-full"
        aria-hidden="true"
      >
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="var(--color-line-strong)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 80 80)"
          className="transition-all duration-1000 ease-out"
        />
        <circle
          cx={dotX}
          cy={dotY}
          r="4.5"
          fill="var(--color-accent)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono text-2xl font-semibold text-ink tabular-nums">
          {clamped}%
        </span>
        <span className="mt-0.5 text-[10px] tracking-[0.14em] text-muted uppercase">
          ORBIT
        </span>
      </div>
    </div>
  );
}

export function MilestonePanorama({ milestones }: MilestonePanoramaProps) {
  const reduceMotion = useReducedMotion();

  if (milestones.length === 0) return null;

  const [featured, ...upcoming] = milestones;

  return (
    <section
      id="milestones"
      className="relative z-10 border-y border-line bg-surface/45 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left 7 cols: Sculptural featured milestone with orbital progress ring */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-7 lg:pr-12"
          >
            <div>
              <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                下一个纪念刻度
              </h2>
              <p className="mt-2 max-w-[46ch] text-sm text-muted">
                {featured.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              <OrbitalRing percent={featured.progressPercent} />

              <div>
                <div className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
                  {featured.targetDate}
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-medium text-ink sm:text-3xl">
                  {featured.title}
                </h3>
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="font-display text-6xl font-normal leading-none text-accent tabular-nums">
                    {featured.isToday ? "TODAY" : featured.daysRemaining}
                  </span>
                  {!featured.isToday && (
                    <span className="font-display text-xl italic text-muted">
                      days remaining
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 5 cols: Clean architectural ledger of upcoming birthdays & anniversaries */}
          <div className="divide-y divide-line border-t border-line pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            {upcoming.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center justify-between gap-4 py-5 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="mt-1 text-accent">
                    {item.kind === "birthday" ? (
                      <Cake size={18} weight="duotone" aria-hidden="true" />
                    ) : (
                      <CalendarHeart size={18} weight="duotone" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-medium text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">{item.subtitle}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {item.targetDate}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="font-display text-3xl font-normal text-ink tabular-nums">
                    {item.isToday ? "今天" : item.daysRemaining}
                  </div>
                  {!item.isToday && (
                    <div className="text-[11px] text-muted">天后</div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
