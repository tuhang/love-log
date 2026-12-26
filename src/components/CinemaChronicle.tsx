import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretDown, MapPin } from "@phosphor-icons/react";
import type { StoryEntry, StoryTag } from "@/config/couple";
import { cn } from "@/lib/utils";

interface CinemaChronicleProps {
  stories: StoryEntry[];
}

const FILTER_TAGS: Array<"全部" | StoryTag> = ["全部", "初遇", "旅行", "日常", "纪念"];

export function CinemaChronicle({ stories }: CinemaChronicleProps) {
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
    <section id="stories" className="relative z-10 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Sticky left editorial index */}
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            光影纪事
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            把并肩走过的城市与季节，按胶片章节逐一归档。点击任意一幕可展开当时的完整心事。
          </p>

          <div
            role="tablist"
            aria-label="按标签筛选章节"
            className="mt-7 flex flex-wrap gap-2"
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
                    "whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all active:scale-[0.96]",
                    selected
                      ? "bg-accent-solid text-accent-ink"
                      : "border border-line bg-surface/65 text-muted hover:border-line-strong hover:text-ink",
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="mt-8 hidden border-t border-line pt-5 lg:block">
            <div className="font-mono text-xs text-muted">
              当前收录 {filtered.length} 幕回忆
            </div>
          </div>
        </div>

        {/* Right widescreen film chapters */}
        <div className="space-y-14 lg:col-span-8">
          {filtered.map((story, idx) => {
            const isExpanded = expandedId === story.id;
            return (
              <motion.article
                key={story.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group border-b border-line pb-12 last:border-b-0 last:pb-0"
              >
                {/* Clean widescreen cinema still (zero text overlaid on photo) */}
                <div className="overflow-hidden rounded-sm border border-line bg-subtle">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Hairline metadata bar below image */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
                  <div className="flex items-center gap-4">
                    <time
                      dateTime={story.date}
                      className="font-mono font-medium text-accent"
                    >
                      {story.date}
                    </time>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} weight="duotone" aria-hidden="true" />
                      {story.location}
                    </span>
                  </div>
                  <span className="font-medium text-muted">{story.tag}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                  {story.title}
                </h3>

                <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-muted sm:text-base">
                  {story.excerpt}
                </p>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : story.id)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-accent transition-opacity hover:opacity-75"
                >
                  {isExpanded ? "收起手记" : "阅读完整手记"}
                  <CaretDown
                    size={13}
                    weight="bold"
                    className={cn(
                      "transition-transform duration-200",
                      isExpanded && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 max-w-[62ch] border-l-2 border-accent/60 pl-4 text-sm leading-loose text-ink/90">
                        {story.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
