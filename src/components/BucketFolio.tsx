import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "@phosphor-icons/react";
import type { BucketGoal } from "@/config/couple";
import { cn } from "@/lib/utils";

interface BucketFolioProps {
  items: BucketGoal[];
  onToggleGoal: (id: string) => void;
}

const CATEGORIES: Array<"全部" | BucketGoal["category"]> = [
  "全部",
  "旅行",
  "烟火日常",
  "约定",
];

export function BucketFolio({ items, onToggleGoal }: BucketFolioProps) {
  const [category, setCategory] = useState<"全部" | BucketGoal["category"]>(
    "全部",
  );
  const reduceMotion = useReducedMotion();

  const doneCount = items.filter((item) => item.done).length;
  const visible =
    category === "全部"
      ? items
      : items.filter((item) => item.category === category);

  const midpoint = Math.ceil(visible.length / 2);
  const leftColumn = visible.slice(0, midpoint);
  const rightColumn = visible.slice(midpoint);

  const renderLedgerRow = (item: BucketGoal, idx: number) => (
    <motion.button
      key={item.id}
      type="button"
      onClick={() => onToggleGoal(item.id)}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
      className="group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors hover:bg-accent-soft/45"
    >
      <div className="flex min-w-0 items-start gap-3.5">
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all",
            item.done
              ? "border-accent-solid bg-accent-solid text-accent-ink"
              : "border-line-strong bg-transparent group-hover:border-accent",
          )}
        >
          {item.done && <Check size={12} weight="bold" />}
        </span>

        <div className="min-w-0">
          <p
            className={cn(
              "text-sm font-medium leading-snug transition-colors sm:text-[15px]",
              item.done ? "text-ink" : "text-ink/85 group-hover:text-ink",
            )}
          >
            {item.title}
          </p>
          <span className="mt-1 inline-block text-[11px] text-muted">
            {item.category}
          </span>
        </div>
      </div>

      <span
        className={cn(
          "shrink-0 pt-0.5 font-mono text-[11px]",
          item.done ? "text-accent" : "text-muted/60",
        )}
      >
        {item.done ? (item.completedDate ?? "DONE") : "PENDING"}
      </span>
    </motion.button>
  );

  return (
    <section id="bucket-list" className="relative z-10 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              百事手记
            </h2>
            <p className="mt-2.5 text-sm text-muted">
              已共同履约{" "}
              <span className="font-display text-2xl font-medium text-accent">
                {doneCount}
              </span>{" "}
              / {items.length} 件约定，点击任意一行即可即时打卡并保存在本地。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="按分类筛选约定"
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
                    "whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all active:scale-[0.96]",
                    selected
                      ? "bg-accent-solid text-accent-ink"
                      : "border border-line bg-surface/65 text-muted hover:border-line-strong hover:text-ink",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column editorial hairline ledger (no boxy card clutter) */}
        <div className="mt-2 grid grid-cols-1 gap-x-12 md:grid-cols-2">
          <div className="divide-y divide-line">
            {leftColumn.map((item, idx) => renderLedgerRow(item, idx))}
          </div>
          <div className="divide-y divide-line border-t border-line md:border-t-0">
            {rightColumn.map((item, idx) => renderLedgerRow(item, idx))}
          </div>
        </div>
      </div>
    </section>
  );
}
