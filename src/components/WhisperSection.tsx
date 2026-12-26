import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { toPng } from "html-to-image";
import {
  CaretLeft,
  CaretRight,
  DownloadSimple,
  Heart,
  Pause,
  Play,
} from "@phosphor-icons/react";
import type { CoupleConfig } from "@/config/couple";
import type { LoveElapsed } from "@/lib/temporal";

interface WhisperSectionProps {
  config: CoupleConfig;
  elapsed: LoveElapsed | null;
}

export function WhisperSection({ config, elapsed }: WhisperSectionProps) {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const whispers = config.whispers;
  const current = whispers[index % whispers.length];

  useEffect(() => {
    if (!autoPlay || reduceMotion || whispers.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % whispers.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoPlay, reduceMotion, whispers.length]);

  const handleExportPoster = async () => {
    if (!posterRef.current || exporting) return;
    setExporting(true);
    setExportStatus(null);
    try {
      const dataUrl = await toPng(posterRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `love-log-${config.firstMeetDate}.png`;
      link.href = dataUrl;
      link.click();
      setExportStatus("纪念卡片已保存");
    } catch {
      setExportStatus("导出失败，请重试");
    } finally {
      setExporting(false);
    }
  };

  return (
    <section className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          ref={posterRef}
          className="glass-panel relative overflow-hidden rounded-3xl p-8 text-center sm:p-12"
        >
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent">
            <Heart size={14} weight="fill" aria-hidden="true" />
            <span>
              {config.partner1.name} &amp; {config.partner2.name}
            </span>
            {elapsed && (
              <span className="font-mono">
                {elapsed.totalDays.toLocaleString("zh-CN")} DAYS
              </span>
            )}
          </div>

          <div className="mx-auto mt-7 min-h-[5.5rem] max-w-2xl">
            <AnimatePresence mode="wait">
              {current && (
                <motion.blockquote
                  key={`${index}-${current.text}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
                    “{current.text}”
                  </p>
                  <footer className="mt-4 text-xs font-medium text-muted">
                    - {current.author}
                  </footer>
                </motion.blockquote>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Controls outside poster capture area so exported PNG stays clean */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="上一句情话"
              onClick={() =>
                setIndex((prev) => (prev - 1 + whispers.length) % whispers.length)
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            >
              <CaretLeft size={16} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={autoPlay ? "暂停情话轮播" : "播放情话轮播"}
              onClick={() => setAutoPlay((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            >
              {autoPlay ? (
                <>
                  <Pause size={14} weight="fill" aria-hidden="true" />
                  暂停轮播
                </>
              ) : (
                <>
                  <Play size={14} weight="fill" aria-hidden="true" />
                  自动轮播
                </>
              )}
            </button>

            <button
              type="button"
              aria-label="下一句情话"
              onClick={() => setIndex((prev) => (prev + 1) % whispers.length)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            >
              <CaretRight size={16} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {exportStatus && (
              <span className="text-xs font-medium text-accent">
                {exportStatus}
              </span>
            )}
            <button
              type="button"
              disabled={exporting}
              onClick={() => void handleExportPoster()}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-all hover:border-accent/50 hover:text-accent active:scale-[0.97] disabled:opacity-60"
            >
              <DownloadSimple size={15} weight="bold" aria-hidden="true" />
              {exporting ? "生成中..." : "导出纪念卡片"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
