import { useRef } from "react";
import {
  MoonStars,
  MusicNotes,
  Pause,
  Play,
  SlidersHorizontal,
  SunHorizon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  siteTitle: string;
  musicPlaying: boolean;
  musicTitle: string;
  motionPaused: boolean;
  onToggleTheme: (originEl: HTMLElement | null) => void;
  onToggleMusic: () => void;
  onToggleMotion: () => void;
  onOpenCustomizer: () => void;
}

const NAV_LINKS = [
  { href: "#milestones", label: "纪年" },
  { href: "#stories", label: "影事" },
  { href: "#gallery", label: "暗房" },
  { href: "#bucket-list", label: "手记" },
  { href: "#keepsake", label: "票根" },
];

export function Navbar({
  siteTitle,
  musicPlaying,
  musicTitle,
  motionPaused,
  onToggleTheme,
  onToggleMusic,
  onToggleMotion,
  onOpenCustomizer,
}: NavbarProps) {
  const themeBtnRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-line bg-canvas/65 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex shrink-0 items-baseline gap-2.5 text-ink transition-opacity hover:opacity-75"
        >
          <span className="font-display text-2xl font-medium italic tracking-tight">
            {siteTitle}
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.22em] text-muted uppercase sm:inline">
            ARCHIVE
          </span>
        </a>

        <nav
          aria-label="主导航"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium tracking-[0.08em] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* WCAG 2.2.2 Pause/Play control for ambient GPU shader & particles */}
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionPaused ? "播放光影背景" : "暂停光影背景"}
            title={motionPaused ? "播放光影背景" : "暂停光影背景"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/65 text-ink transition-all hover:border-line-strong hover:bg-surface active:scale-[0.95]"
          >
            {motionPaused ? (
              <Play size={14} weight="fill" aria-hidden="true" />
            ) : (
              <Pause size={14} weight="fill" aria-hidden="true" />
            )}
          </button>

          {/* Ambient music toggle */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={
              musicPlaying
                ? `暂停背景伴奏: ${musicTitle}`
                : `播放背景伴奏: ${musicTitle}`
            }
            title={musicPlaying ? `正在播放: ${musicTitle}` : `播放: ${musicTitle}`}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-all active:scale-[0.95]",
              musicPlaying
                ? "border-accent bg-accent-soft text-accent"
                : "border-line bg-surface/65 text-ink hover:border-line-strong hover:bg-surface",
            )}
          >
            <MusicNotes
              size={15}
              weight={musicPlaying ? "fill" : "regular"}
              className={musicPlaying ? "vinyl-spinning" : ""}
              aria-hidden="true"
            />
            <span className="hidden whitespace-nowrap sm:inline">
              {musicPlaying ? "配乐中" : "配乐"}
            </span>
          </button>

          {/* Live customizer trigger */}
          <button
            type="button"
            onClick={onOpenCustomizer}
            aria-label="定制你们的纪念册"
            title="定制你们的纪念册"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/65 text-ink transition-all hover:border-line-strong hover:bg-surface active:scale-[0.95]"
          >
            <SlidersHorizontal size={15} weight="bold" aria-hidden="true" />
          </button>

          {/* One-click dual theme toggle with circular ripple View Transition */}
          <button
            ref={themeBtnRef}
            type="button"
            onClick={() => onToggleTheme(themeBtnRef.current)}
            title="一键切换昼光 / 星幕双主题"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong bg-surface/75 px-3.5 text-xs font-medium text-ink transition-all hover:border-accent/60 hover:text-accent active:scale-[0.95]"
          >
            <span className="theme-icon-to-dark items-center gap-1.5">
              <MoonStars size={15} weight="duotone" aria-hidden="true" />
              <span className="sr-only">切换到子夜星幕深色主题</span>
              <span aria-hidden="true" className="hidden whitespace-nowrap sm:inline">
                星幕
              </span>
            </span>
            <span className="theme-icon-to-light items-center gap-1.5">
              <SunHorizon size={15} weight="duotone" aria-hidden="true" />
              <span className="sr-only">切换到晨光画册浅色主题</span>
              <span aria-hidden="true" className="hidden whitespace-nowrap sm:inline">
                昼光
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
