import { motion, useReducedMotion } from "motion/react";
import { Cake, CalendarHeart, Sparkle } from "@phosphor-icons/react";
import type { ComputedMilestone } from "@/lib/temporal";

interface MilestoneBentoProps {
  milestones: ComputedMilestone[];
}

export function MilestoneBento({ milestones }: MilestoneBentoProps) {
  const reduceMotion = useReducedMotion();

  if (milestones.length === 0) return null;

  const [featured, ...others] = milestones;

  return (
    <section id="milestones" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            下一个值得庆祝的日子
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            根据你们的专属日程自动计算倒计时，纪念日当天会自动燃放礼花。
          </p>
        </div>

        {/* Asymmetric 2-column Bento: 1 featured milestone + stacked upcoming dates */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-accent/25 bg-accent-soft p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-accent">
                <Sparkle size={14} weight="fill" aria-hidden="true" />
                {featured.isToday ? "就是今天" : "最近倒计时"}
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {featured.subtitle}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
              <div>
                <div className="font-mono text-xs text-muted">
                  目标日期 {featured.targetDate}
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-bold text-accent tabular-nums sm:text-5xl">
                    {featured.isToday ? "TODAY" : featured.daysRemaining}
                  </span>
                  {!featured.isToday && (
                    <span className="text-base font-medium text-ink">天后</span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs font-medium text-muted">当前周期进度</div>
                <div className="mt-1 font-mono text-2xl font-bold text-ink tabular-nums">
                  {featured.progressPercent}%
                </div>
              </div>
            </div>
          </motion.article>

          <div className="grid grid-cols-1 gap-4 lg:col-span-5">
            {others.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-panel flex items-center justify-between gap-4 rounded-2xl p-5"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    {item.kind === "birthday" ? (
                      <Cake size={20} weight="duotone" aria-hidden="true" />
                    ) : (
                      <CalendarHeart size={20} weight="duotone" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-muted">
                      {item.subtitle}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-muted">
                      {item.targetDate}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="font-mono text-2xl font-bold text-ink tabular-nums">
                    {item.isToday ? "今天" : item.daysRemaining}
                  </div>
                  {!item.isToday && (
                    <div className="text-[11px] font-medium text-muted">天后</div>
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
