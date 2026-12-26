import { useEffect, useRef, useState } from "react";
import { ArrowCounterClockwise, Check, Copy, X } from "@phosphor-icons/react";
import type { CoupleConfig } from "@/config/couple";
import { bindDialogDismiss, closeTopLayerDialog } from "@/lib/dialog";

interface CustomizerDialogProps {
  open: boolean;
  config: CoupleConfig;
  onClose: () => void;
  onSave: (next: CoupleConfig) => void;
  onReset: () => void;
}

export function CustomizerDialog({
  open,
  config,
  onClose,
  onSave,
  onReset,
}: CustomizerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<CoupleConfig>(config);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDraft(config);
  }, [config, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return bindDialogDismiss(dialog, onClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      void closeTopLayerDialog(dialog);
    }
  }, [open]);

  const handleClose = () => {
    if (dialogRef.current) {
      void closeTopLayerDialog(dialogRef.current);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSave(draft);
    handleClose();
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(draft, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="customizer-title"
      className="love-dialog w-full max-w-2xl"
    >
      <div className="editorial-glass mx-auto max-h-[88dvh] overflow-y-auto rounded-lg p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <h2
              id="customizer-title"
              className="font-display text-2xl font-medium tracking-tight text-ink"
            >
              定制你们的纪念册
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              修改后立即在浏览器预览并缓存；复制 JSON 更新仓库 src/config/couple.ts 即可自动部署到 GitHub Pages。
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="关闭定制面板"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-subtle"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="cfg-p1-name"
                className="text-xs font-semibold text-ink"
              >
                伴侣一昵称
              </label>
              <input
                id="cfg-p1-name"
                type="text"
                required
                value={draft.partner1.name}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    partner1: { ...draft.partner1, name: e.target.value },
                  })
                }
                className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="cfg-p2-name"
                className="text-xs font-semibold text-ink"
              >
                伴侣二昵称
              </label>
              <input
                id="cfg-p2-name"
                type="text"
                required
                value={draft.partner2.name}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    partner2: { ...draft.partner2, name: e.target.value },
                  })
                }
                className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="cfg-date"
                className="text-xs font-semibold text-ink"
              >
                相恋纪念日
              </label>
              <input
                id="cfg-date"
                type="date"
                required
                value={draft.firstMeetDate}
                onChange={(e) =>
                  setDraft({ ...draft, firstMeetDate: e.target.value })
                }
                className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 font-mono text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="cfg-time"
                className="text-xs font-semibold text-ink"
              >
                相恋时刻 (可选)
              </label>
              <input
                id="cfg-time"
                type="time"
                step={1}
                value={draft.firstMeetTime}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    firstMeetTime:
                      e.target.value.length === 5
                        ? `${e.target.value}:00`
                        : e.target.value || "00:00:00",
                  })
                }
                className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 font-mono text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cfg-hero-title"
              className="text-xs font-semibold text-ink"
            >
              首页主标题
            </label>
            <input
              id="cfg-hero-title"
              type="text"
              required
              value={draft.heroTitle}
              onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
              className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cfg-motto"
              className="text-xs font-semibold text-ink"
            >
              卷首语 / 副标题
            </label>
            <textarea
              id="cfg-motto"
              rows={2}
              value={draft.motto}
              onChange={(e) => setDraft({ ...draft, motto: e.target.value })}
              className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="cfg-avatar-1"
                className="text-xs font-semibold text-ink"
              >
                伴侣一肖像路径或 URL
              </label>
              <input
                id="cfg-avatar-1"
                type="text"
                value={draft.partner1.avatar}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    partner1: { ...draft.partner1, avatar: e.target.value },
                  })
                }
                className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="cfg-avatar-2"
                className="text-xs font-semibold text-ink"
              >
                伴侣二肖像路径或 URL
              </label>
              <input
                id="cfg-avatar-2"
                type="text"
                value={draft.partner2.avatar}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    partner2: { ...draft.partner2, avatar: e.target.value },
                  })
                }
                className="rounded-sm border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-accent/30"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopyJson()}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-subtle"
              >
                {copied ? (
                  <>
                    <Check size={14} weight="bold" aria-hidden="true" />
                    已复制 JSON
                  </>
                ) : (
                  <>
                    <Copy size={14} weight="bold" aria-hidden="true" />
                    复制配置 JSON
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onReset();
                  handleClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                <ArrowCounterClockwise size={14} weight="bold" aria-hidden="true" />
                恢复默认
              </button>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-solid px-6 py-2.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover active:scale-[0.97]"
            >
              保存并预览
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
