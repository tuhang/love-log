import {
  Heart,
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
  onToggleTheme: () => void;
  onToggleMusic: () => void;
  onToggleMotion: () => void;
  onOpenCustomizer: () => void;
}

const NAV_LINKS = [
  { href: "#milestones", label: "纪念日" },
  { href: "#stories", label: "故事" },
  { href: "#gallery", label: "相册" },
  { href: "#bucket-list", label: "清单" },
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
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-line bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent-solid text-accent-ink">
            <Heart size={16} weight="fill" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">{siteTitle}</span>
        </a>

        <nav
          aria-label="主导航"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* WCAG 2.2.2 Pause/Play control for ambient particles (no aria-pressed when label swaps) */}
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionPaused ? "播放背景动效" : "暂停背景动效"}
            title={motionPaused ? "播放背景动效" : "暂停背景动效"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/80 text-ink transition-all hover:border-line-strong hover:bg-subtle active:scale-[0.96]"
          >
            {motionPaused ? (
              <Play size={16} weight="fill" aria-hidden="true" />
            ) : (
              <Pause size={16} weight="fill" aria-hidden="true" />
            )}
          </button>

          {/* Ambient music toggle */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={
              musicPlaying
                ? `暂停背景音乐: ${musicTitle}`
                : `播放背景音乐: ${musicTitle}`
            }
            title={musicPlaying ? `正在播放: ${musicTitle}` : `播放: ${musicTitle}`}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-all active:scale-[0.96]",
              musicPlaying
                ? "border-accent bg-accent-soft text-accent"
                : "border-line bg-surface/80 text-ink hover:border-line-strong hover:bg-subtle",
            )}
          >
            <MusicNotes
              size={16}
              weight={musicPlaying ? "fill" : "regular"}
              className={musicPlaying ? "vinyl-spinning" : ""}
              aria-hidden="true"
            />
            <span className="hidden whitespace-nowrap sm:inline">
              {musicPlaying ? "伴奏中" : "音乐"}
            </span>
          </button>

          {/* Live customizer trigger */}
          <button
            type="button"
            onClick={onOpenCustomizer}
            aria-label="定制你们的主页"
            title="定制你们的主页"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface/80 text-ink transition-all hover:border-line-strong hover:bg-subtle active:scale-[0.96]"
          >
            <SlidersHorizontal size={16} weight="bold" aria-hidden="true" />
          </button>

          {/* One-click dual theme toggle with CSS-driven icon/SR-label states */}
          <button
            type="button"
            onClick={onToggleTheme}
            title="一键切换晨曦/星空主题"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3 text-xs font-medium text-ink transition-all hover:border-accent/50 hover:text-accent active:scale-[0.96]"
          >
            <span className="theme-icon-to-dark items-center gap-1.5">
              <MoonStars size={16} weight="duotone" aria-hidden="true" />
              <span className="sr-only">切换到星空深色主题</span>
              <span aria-hidden="true" className="hidden whitespace-nowrap sm:inline">
                星空
              </span>
            </span>
            <span className="theme-icon-to-light items-center gap-1.5">
              <SunHorizon size={16} weight="duotone" aria-hidden="true" />
              <span className="sr-only">切换到晨曦浅色主题</span>
              <span aria-hidden="true" className="hidden whitespace-nowrap sm:inline">
                晨曦
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
