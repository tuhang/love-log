import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  FilmStrip,
  MapPin,
  X,
} from "@phosphor-icons/react";
import type { PhotoMemory } from "@/config/couple";
import { bindDialogDismiss, closeTopLayerDialog } from "@/lib/dialog";
import { cn } from "@/lib/utils";

interface DarkroomCoverflowProps {
  photos: PhotoMemory[];
}

export function DarkroomCoverflow({ photos }: DarkroomCoverflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  const total = photos.length;
  const activePhoto = photos[activeIndex] ?? photos[0];

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return bindDialogDismiss(dialog, () => setLightboxOpen(false));
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxOpen && !dialog.open) {
      dialog.showModal();
    }
  }, [lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, total]);

  const handleCloseLightbox = () => {
    if (dialogRef.current) {
      void closeTopLayerDialog(dialogRef.current);
    }
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="gallery"
      className="relative z-10 overflow-hidden border-y border-line bg-surface/40 py-20 backdrop-blur-md md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              胶片暗房展廊
            </h2>
            <p className="mt-2 text-sm text-muted">
              点击左右景深画面切换胶片定格，点击居中主画进入全屏灯箱细看。
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="上一张胶片"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/80 text-ink transition-colors hover:border-line-strong hover:text-accent active:scale-[0.95]"
            >
              <CaretLeft size={16} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="下一张胶片"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/80 text-ink transition-colors hover:border-line-strong hover:text-accent active:scale-[0.95]"
            >
              <CaretRight size={16} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D Spatial Coverflow Stage */}
        <div
          style={{ perspective: 1400 }}
          className="relative mt-10 flex h-[320px] items-center justify-center sm:h-[420px] md:h-[470px]"
        >
          {photos.map((photo, index) => {
            const offset = getRelativeOffset(index);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            const xPercent = offset * 54;
            const rotateY = offset * -28;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.64;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.52 : 0.18;
            const zIndex = 20 - absOffset * 5;

            if (!isVisible) return null;

            return (
              <motion.button
                key={photo.id}
                type="button"
                aria-label={isCenter ? `放大查看: ${photo.caption}` : `切换到: ${photo.caption}`}
                onClick={() => {
                  if (isCenter) {
                    setLightboxOpen(true);
                  } else {
                    setActiveIndex(index);
                  }
                }}
                initial={false}
                animate={
                  reduceMotion
                    ? {
                        x: `${xPercent}%`,
                        scale,
                        opacity,
                        zIndex,
                      }
                    : {
                        x: `${xPercent}%`,
                        rotateY,
                        scale,
                        opacity,
                        zIndex,
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 190,
                  damping: 26,
                }}
                className={cn(
                  "absolute w-[84%] max-w-[660px] cursor-pointer overflow-hidden rounded-sm border bg-surface p-2 shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                  isCenter
                    ? "border-line-strong shadow-black/35"
                    : "border-line shadow-black/20",
                )}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-subtle">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active frame editorial caption strip (below image, never overlaid) */}
        {activePhoto && (
          <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <div>
              <p className="font-display text-xl font-medium text-ink sm:text-2xl">
                {activePhoto.caption}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={13} weight="duotone" aria-hidden="true" />
                  {activePhoto.location}
                </span>
                <span className="font-mono">{activePhoto.date}</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <FilmStrip size={13} weight="duotone" aria-hidden="true" />
                  {activePhoto.filmStock}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent active:scale-[0.96]"
            >
              <ArrowsOutSimple size={14} weight="bold" aria-hidden="true" />
              全屏查看
            </button>
          </div>
        )}

        {/* 35mm contact sheet selector */}
        <div className="mx-auto mt-7 flex max-w-2xl items-center justify-center gap-2.5 overflow-x-auto pb-1">
          {photos.map((photo, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`选择第 ${idx + 1} 张: ${photo.caption}`}
                className={cn(
                  "h-12 w-20 shrink-0 overflow-hidden rounded-sm border transition-all",
                  active
                    ? "border-accent opacity-100 ring-2 ring-accent/25"
                    : "border-line opacity-55 hover:opacity-90",
                )}
              >
                <img
                  src={photo.src}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Native top-layer Darkroom Lightbox <dialog> */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="darkroom-lightbox-title"
        className="love-dialog w-full"
      >
        {activePhoto && (
          <div className="editorial-glass relative mx-auto overflow-hidden rounded-lg p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3
                  id="darkroom-lightbox-title"
                  className="truncate font-display text-xl font-medium text-ink"
                >
                  {activePhoto.caption}
                </h3>
                <p className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span>{activePhoto.location}</span>
                  <span className="font-mono">{activePhoto.date}</span>
                  <span className="font-mono">{activePhoto.filmStock}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="关闭全屏灯箱"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden rounded-sm bg-subtle">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="max-h-[68dvh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                <CaretLeft size={14} weight="bold" aria-hidden="true" />
                上一张
              </button>
              <span className="font-mono text-xs text-muted">
                {activeIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                下一张
                <CaretRight size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
