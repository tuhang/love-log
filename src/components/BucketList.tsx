import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "@phosphor-icons/react";
import type { BucketGoal } from "@/config/couple";
import { cn } from "@/lib/utils";

interface BucketListProps {
  items: BucketGoal[];
  onToggleGoal: (id: string) => void;
}

const CATEGORIES: Array<"全部" | BucketGoal["category"]> = [
  "全部",
  "旅行",
  "烟火日常",
  "约定",
];

export function BucketList({ items, onToggleGoal }: BucketListProps) {
  const [category, setCategory] = useState<"全部" | BucketGoal["category"]>(
    "全部",
  );
  const reduceMotion = useReducedMotion();

  const doneCount = items.filter((item) => item.done).length;
  const visible =
    category === "全部"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <section id="bucket-list" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              想一起完成的小事
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              已完成{" "}
              <span className="font-mono font-semibold text-accent">
                {doneCount} / {items.length}
              </span>{" "}
              项，点击条目即可即时打卡并自动保存在本地浏览器。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="按分类筛选愿望清单"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all active:scale-[0.97]",
                    selected
                      ? "bg-accent-solid text-accent-ink"
                      : "border border-line bg-surface/80 text-muted hover:border-line-strong hover:text-ink",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onToggleGoal(item.id)}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "glass-panel flex items-start gap-3.5 rounded-2xl p-4 text-left transition-all hover:border-line-strong active:scale-[0.98]",
                item.done && "border-accent/30 bg-accent-soft/60",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                  item.done
                    ? "border-accent-solid bg-accent-solid text-accent-ink"
                    : "border-line-strong bg-surface",
                )}
              >
                {item.done && <Check size={13} weight="bold" />}
              </span>

              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-sm font-medium leading-snug",
                    item.done ? "text-ink" : "text-ink/90",
                  )}
                >
                  {item.title}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-muted">
                  <span>{item.category}</span>
                  {item.done && (
                    <span className="font-mono text-accent">
                      {item.completedDate ?? "已达成"}
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
