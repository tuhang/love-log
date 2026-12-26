import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CaretLeft, CaretRight, MapPin, X } from "@phosphor-icons/react";
import type { PhotoMemory } from "@/config/couple";
import { bindDialogDismiss, closeTopLayerDialog } from "@/lib/dialog";

interface PhotoGalleryProps {
  photos: PhotoMemory[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    return bindDialogDismiss(dialog, () => {
      setSelectedIndex(null);
    });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length,
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, photos.length]);

  const handleClose = () => {
    if (dialogRef.current) {
      void closeTopLayerDialog(dialogRef.current);
    }
  };

  return (
    <section id="gallery" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            拍立得胶片墙
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            点击任意一张照片进入沉浸式灯箱浏览，支持键盘方向键切换。
          </p>
        </div>

        {/* Polaroid grid: zero text overlaid on images; captions live inside the paper border below */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={
                reduceMotion ? undefined : { y: -6, rotate: 0, scale: 1.02 }
              }
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={
                reduceMotion ? undefined : { rotate: `${photo.tilt}deg` }
              }
              className="group flex flex-col rounded-2xl border border-line bg-surface p-3 pb-5 text-left shadow-lg shadow-black/5 transition-shadow hover:border-line-strong hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-subtle">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-4 px-1">
                <p className="text-sm font-semibold text-ink">{photo.caption}</p>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-muted">
                  <span className="truncate">{photo.location}</span>
                  <span className="shrink-0 font-mono text-[11px]">
                    {photo.date}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Native top-layer modal <dialog> with closedby="any" light-dismiss + @starting-style animation */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-caption"
        className="love-dialog w-full"
      >
        {activePhoto && (
          <div className="glass-panel relative mx-auto overflow-hidden rounded-3xl p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3
                  id="lightbox-caption"
                  className="truncate text-base font-bold text-ink sm:text-lg"
                >
                  {activePhoto.caption}
                </h3>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted">
                  <MapPin size={13} weight="duotone" aria-hidden="true" />
                  <span>{activePhoto.location}</span>
                  <span className="font-mono">{activePhoto.date}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="关闭灯箱"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-subtle">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="max-h-[68dvh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + photos.length) % photos.length,
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                <CaretLeft size={15} weight="bold" aria-hidden="true" />
                上一张
              </button>

              <span className="font-mono text-xs text-muted">
                {(selectedIndex ?? 0) + 1} / {photos.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % photos.length,
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                下一张
                <CaretRight size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
