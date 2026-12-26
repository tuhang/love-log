import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { CaretDown, MapPin } from "@phosphor-icons/react";
import type { StoryEntry, StoryTag } from "@/config/couple";
import { cn } from "@/lib/utils";

interface StoryTimelineProps {
  stories: StoryEntry[];
}

const FILTER_TAGS: Array<"全部" | StoryTag> = ["全部", "初遇", "旅行", "日常", "纪念"];

export function StoryTimeline({ stories }: StoryTimelineProps) {
  const [activeTag, setActiveTag] = useState<"全部" | StoryTag>("全部");
  const [expandedId, setExpandedId] = useState<string | null>(
    stories[0]?.id ?? null,
  );
  const reduceMotion = useReducedMotion();

  const filtered =
    activeTag === "全部"
      ? stories
      : stories.filter((item) => item.tag === activeTag);

  return (
    <section id="stories" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              我们的故事时间轴
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              按心情与主题翻阅每一个值得珍藏的节点，点击卡片展开完整记录。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="按标签筛选故事"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TAGS.map((tag) => {
              const selected = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTag(tag)}
                  className={cn(
                    "whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all active:scale-[0.97]",
                    selected
                      ? "bg-accent-solid text-accent-ink"
                      : "border border-line bg-surface/80 text-muted hover:border-line-strong hover:text-ink",
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-10 space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-line md:before:left-1/2 md:before:-translate-x-1/2">
          {filtered.map((story, idx) => {
            const isExpanded = expandedId === story.id;
            const isRight = idx % 2 === 1;

            return (
              <motion.article
                key={story.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "relative pl-10 md:w-1/2 md:pl-0",
                  isRight ? "md:ml-auto md:pl-10" : "md:pr-10",
                )}
              >
                {/* Timeline anchor node */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6 left-[10px] h-3 w-3 rounded-full border-2 border-accent bg-canvas md:left-auto",
                    isRight
                      ? "md:-left-[6px]"
                      : "md:-right-[6px]",
                  )}
                />

                <div className="glass-panel rounded-2xl p-5 transition-colors hover:border-line-strong sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <time
                      dateTime={story.date}
                      className="font-mono text-xs font-medium text-accent"
                    >
                      {story.date}
                    </time>
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                      {story.tag}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-ink">
                    {story.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {story.excerpt}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <MapPin size={14} weight="duotone" aria-hidden="true" />
                      {story.location}
                    </span>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : story.id)
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                    >
                      {isExpanded ? "收起" : "展开全文"}
                      <CaretDown
                        size={14}
                        weight="bold"
                        className={cn(
                          "transition-transform duration-200",
                          isExpanded && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink/90">
                          {story.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
