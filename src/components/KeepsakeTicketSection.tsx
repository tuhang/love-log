import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { toPng } from "html-to-image";
import {
  CaretLeft,
  CaretRight,
  DownloadSimple,
  Pause,
  Play,
  SealCheck,
} from "@phosphor-icons/react";
import type { CoupleConfig } from "@/config/couple";
import type { LoveElapsed } from "@/lib/temporal";

interface KeepsakeTicketSectionProps {
  config: CoupleConfig;
  elapsed: LoveElapsed | null;
}

const BARCODE_WEIGHTS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2];

export function KeepsakeTicketSection({
  config,
  elapsed,
}: KeepsakeTicketSectionProps) {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [exportMsg, setExportMsg] = useState<string | null>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const whispers = config.whispers;
  const current = whispers[index % whispers.length];

  useEffect(() => {
    if (!autoPlay || reduceMotion || whispers.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % whispers.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [autoPlay, reduceMotion, whispers.length]);

  const handleExportTicket = async () => {
    if (!ticketRef.current || exporting) return;
    setExporting(true);
    setExportMsg(null);
    try {
      const dataUrl = await toPng(ticketRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `love-log-ticket-${config.firstMeetDate}.png`;
      link.href = dataUrl;
      link.click();
      setExportMsg("纪念票根已保存为 PNG");
    } catch {
      setExportMsg("导出失败，请重试");
    } finally {
      setExporting(false);
    }
  };

  return (
    <section
      id="keepsake"
      className="relative z-10 border-t border-line bg-surface/40 py-20 backdrop-blur-md md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              封存此刻的纪念票根
            </h2>
            <p className="mt-2 text-sm text-muted">
              轻触火漆印翻阅彼此写下的短句，随时将当下的天数与情话压印成一张电影票根保存。
            </p>
          </div>

          <div className="flex items-center gap-3">
            {exportMsg && (
              <span className="text-xs font-medium text-accent">{exportMsg}</span>
            )}
            <button
              type="button"
              disabled={exporting}
              onClick={() => void handleExportTicket()}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent-solid px-5 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover active:scale-[0.97] disabled:opacity-60"
            >
              <DownloadSimple size={15} weight="bold" aria-hidden="true" />
              {exporting ? "压印中..." : "收藏纪念票根 PNG"}
            </button>
          </div>
        </div>

        {/* Vintage Arthouse Cinema Ticket Stub (captured cleanly by html-to-image) */}
        <div
          ref={ticketRef}
          className="ticket-notches editorial-glass mt-10 grid grid-cols-1 overflow-hidden rounded-lg md:grid-cols-12"
        >
          {/* Left main ticket body: Wax seal & whisper letter */}
          <div className="flex flex-col justify-between p-7 sm:p-10 md:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <span className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
                ADMIT TWO / {config.siteTitle}
              </span>
              <span className="font-mono text-[11px] text-muted">
                SINCE {config.firstMeetDate}
              </span>
            </div>

            <div className="my-8 min-h-[6.5rem]">
              <AnimatePresence mode="wait">
                {current && (
                  <motion.blockquote
                    key={`${index}-${current.text}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-display text-2xl font-medium leading-relaxed text-ink sm:text-3xl">
                      “{current.text}”
                    </p>
                    <footer className="mt-4 flex items-center gap-3 text-xs text-muted">
                      <span>- {current.author}</span>
                      <span className="font-mono text-[11px]">{current.date}</span>
                    </footer>
                  </motion.blockquote>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
              <div className="font-display text-lg text-ink">
                {config.partner1.name}{" "}
                <span className="italic text-accent">&amp;</span>{" "}
                {config.partner2.name}
              </div>

              {/* Tactile crimson wax seal emblem */}
              <div className="inline-flex items-center gap-2 text-xs font-medium text-accent">
                <SealCheck size={20} weight="fill" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
                  SEALED IN TIME
                </span>
              </div>
            </div>
          </div>

          {/* Right perforated stub */}
          <div className="flex flex-col justify-between border-t border-dashed border-line-strong bg-subtle/50 p-7 sm:p-8 md:col-span-4 md:border-t-0 md:border-l">
            <div>
              <div className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">
                DURATION COUNTER
              </div>
              <div className="mt-2 font-display text-6xl font-normal leading-none text-accent tabular-nums">
                {elapsed ? elapsed.totalDays.toLocaleString("zh-CN") : "---"}
              </div>
              <div className="mt-1 font-display text-lg italic text-ink">
                Days Together
              </div>
            </div>

            <div className="my-6 space-y-1.5 border-y border-line py-4 font-mono text-[11px] text-muted">
              <div className="flex justify-between">
                <span>PREMIERE</span>
                <span className="text-ink">{config.firstMeetDate}</span>
              </div>
              <div className="flex justify-between">
                <span>SEAT</span>
                <span className="text-ink">ROW 05 / 20</span>
              </div>
              <div className="flex justify-between">
                <span>ARCHIVE</span>
                <span className="text-ink">NO. {String(index + 1).padStart(3, "0")}</span>
              </div>
            </div>

            {/* Minimal typographic ticket barcode */}
            <div aria-hidden="true" className="flex h-9 items-stretch gap-[3px] opacity-65">
              {BARCODE_WEIGHTS.map((w, i) => (
                <span
                  key={i}
                  style={{ flexGrow: w }}
                  className="bg-ink"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Accessible carousel controls below the captured ticket area */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="上一封短笺"
              onClick={() =>
                setIndex((prev) => (prev - 1 + whispers.length) % whispers.length)
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/80 text-ink transition-colors hover:border-line-strong hover:text-accent"
            >
              <CaretLeft size={15} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={autoPlay ? "暂停短笺轮播" : "播放短笺轮播"}
              onClick={() => setAutoPlay((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:text-accent"
            >
              {autoPlay ? (
                <>
                  <Pause size={13} weight="fill" aria-hidden="true" />
                  暂停轮播
                </>
              ) : (
                <>
                  <Play size={13} weight="fill" aria-hidden="true" />
                  自动轮播
                </>
              )}
            </button>

            <button
              type="button"
              aria-label="下一封短笺"
              onClick={() => setIndex((prev) => (prev + 1) % whispers.length)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/80 text-ink transition-colors hover:border-line-strong hover:text-accent"
            >
              <CaretRight size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <span className="font-mono text-xs text-muted">
            {index + 1} / {whispers.length}
          </span>
        </div>
      </div>
    </section>
  );
}
