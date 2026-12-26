import { useCallback, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { GithubLogo, Heart } from "@phosphor-icons/react";
import {
  BUCKET_STORAGE_KEY,
  defaultCoupleConfig,
  loadCoupleConfig,
  resetCoupleConfig,
  saveCoupleConfig,
  type BucketGoal,
  type CoupleConfig,
} from "@/config/couple";
import { ambientAudio } from "@/lib/audio";
import {
  computeLoveElapsed,
  computeUpcomingMilestones,
  ensureTemporal,
  type ComputedMilestone,
  type LoveElapsed,
} from "@/lib/temporal";
import {
  getResolvedScheme,
  subscribeColorScheme,
  toggleColorSchemeWithTransition,
  type ColorScheme,
} from "@/lib/theme";
import { AmbientCanvas } from "@/components/AmbientCanvas";
import { BucketFolio } from "@/components/BucketFolio";
import { CinemaChronicle } from "@/components/CinemaChronicle";
import { CustomizerDialog } from "@/components/CustomizerDialog";
import { DarkroomCoverflow } from "@/components/DarkroomCoverflow";
import { HeroSection } from "@/components/HeroSection";
import { KeepsakeTicketSection } from "@/components/KeepsakeTicketSection";
import { MilestonePanorama } from "@/components/MilestonePanorama";
import { Navbar } from "@/components/Navbar";
import { WebGLAtmosphere } from "@/components/WebGLAtmosphere";

function loadBucketState(initial: BucketGoal[]): BucketGoal[] {
  try {
    const raw = localStorage.getItem(BUCKET_STORAGE_KEY);
    if (!raw) return initial;
    const saved = JSON.parse(raw) as Record<
      string,
      { done: boolean; completedDate?: string }
    >;
    return initial.map((item) =>
      saved[item.id]
        ? {
            ...item,
            done: saved[item.id].done,
            completedDate: saved[item.id].completedDate,
          }
        : item,
    );
  } catch {
    return initial;
  }
}

export function App() {
  const [config, setConfig] = useState<CoupleConfig>(() => loadCoupleConfig());
  const [scheme, setScheme] = useState<ColorScheme>(() => getResolvedScheme());
  const [motionPaused, setMotionPaused] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [elapsed, setElapsed] = useState<LoveElapsed | null>(null);
  const [milestones, setMilestones] = useState<ComputedMilestone[]>([]);
  const [bucketItems, setBucketItems] = useState<BucketGoal[]>(() =>
    loadBucketState(loadCoupleConfig().bucketList),
  );

  const celebratedAnniversaryRef = useRef(false);

  const fireCelebration = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const palette =
      getResolvedScheme() === "dark"
        ? ["#f07693", "#e4c2a1", "#ffdce4", "#94a3b8"]
        : ["#b32447", "#e06d88", "#d4a373", "#f4acb7"];

    void confetti({
      particleCount: 64,
      spread: 72,
      origin: { y: 0.62 },
      colors: palette,
    });
  }, []);

  useEffect(() => {
    return subscribeColorScheme((resolved) => {
      setScheme(resolved);
    });
  }, []);

  useEffect(() => {
    document.title = `${config.partner1.name} & ${config.partner2.name} - ${config.siteTitle}`;
  }, [config.partner1.name, config.partner2.name, config.siteTitle]);

  useEffect(() => {
    let active = true;
    let timerId: number | null = null;

    void ensureTemporal().then((Temporal) => {
      if (!active) return;

      const updateClock = () => {
        try {
          setElapsed(
            computeLoveElapsed(
              Temporal,
              config.firstMeetDate,
              config.firstMeetTime,
              config.timeZone,
            ),
          );
        } catch {
          // Ignore invalid transient input
        }
      };

      const updateMilestones = () => {
        try {
          const next = computeUpcomingMilestones(
            Temporal,
            config.firstMeetDate,
            config.anniversaries,
            config.timeZone,
          );
          setMilestones(next);

          if (
            !celebratedAnniversaryRef.current &&
            next.some((item) => item.isToday)
          ) {
            celebratedAnniversaryRef.current = true;
            window.setTimeout(() => fireCelebration(), 700);
          }
        } catch {
          setMilestones([]);
        }
      };

      updateClock();
      updateMilestones();
      timerId = window.setInterval(updateClock, 1000);
    });

    return () => {
      active = false;
      if (timerId !== null) window.clearInterval(timerId);
    };
  }, [
    config.firstMeetDate,
    config.firstMeetTime,
    config.timeZone,
    config.anniversaries,
    fireCelebration,
  ]);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const handleToggleTheme = (originEl: HTMLElement | null) => {
    toggleColorSchemeWithTransition(originEl, (next) => {
      setScheme(next);
    });
  };

  const handleToggleMusic = () => {
    void ambientAudio.toggle(config.music.url).then((playing) => {
      setMusicPlaying(playing);
    });
  };

  const handleSaveConfig = (next: CoupleConfig) => {
    setConfig(next);
    saveCoupleConfig(next);
  };

  const handleResetConfig = () => {
    resetCoupleConfig();
    setConfig(defaultCoupleConfig);
  };

  const handleToggleGoal = (id: string) => {
    setBucketItems((prev) => {
      const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, ".");
      const next = prev.map((item) => {
        if (item.id !== id) return item;
        const becomingDone = !item.done;
        if (becomingDone) {
          fireCelebration();
        }
        return {
          ...item,
          done: becomingDone,
          completedDate: becomingDone ? todayStr : undefined,
        };
      });

      try {
        const compact: Record<string, { done: boolean; completedDate?: string }> =
          {};
        for (const item of next) {
          compact[item.id] = {
            done: item.done,
            completedDate: item.completedDate,
          };
        }
        localStorage.setItem(BUCKET_STORAGE_KEY, JSON.stringify(compact));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="relative min-h-[100dvh] bg-canvas text-ink">
      <WebGLAtmosphere scheme={scheme} paused={motionPaused} />
      <AmbientCanvas scheme={scheme} paused={motionPaused} />
      <div aria-hidden="true" className="film-grain-overlay" />

      <Navbar
        siteTitle={config.siteTitle}
        musicPlaying={musicPlaying}
        musicTitle={config.music.title}
        motionPaused={motionPaused}
        onToggleTheme={handleToggleTheme}
        onToggleMusic={handleToggleMusic}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
        onOpenCustomizer={() => setCustomizerOpen(true)}
      />

      <main>
        <HeroSection
          config={config}
          elapsed={elapsed}
          onCelebrate={fireCelebration}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        <MilestonePanorama milestones={milestones} />

        <CinemaChronicle stories={config.stories} />

        <DarkroomCoverflow photos={config.photos} />

        <BucketFolio items={bucketItems} onToggleGoal={handleToggleGoal} />

        <KeepsakeTicketSection config={config} elapsed={elapsed} />
      </main>

      <footer className="relative z-10 border-t border-line py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-xs text-muted sm:flex-row sm:px-8">
          <div className="inline-flex items-center gap-1.5">
            <span className="font-display text-sm italic text-ink">
              {config.siteTitle}
            </span>
            <Heart size={13} weight="fill" className="text-accent" aria-hidden="true" />
            <span>
              {config.partner1.name} &amp; {config.partner2.name}
            </span>
          </div>

          <a
            href="https://github.com/tuhang/love-log"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"
          >
            <GithubLogo size={15} weight="fill" aria-hidden="true" />
            <span>tuhang/love-log</span>
          </a>
        </div>
      </footer>

      <CustomizerDialog
        open={customizerOpen}
        config={config}
        onClose={() => setCustomizerOpen(false)}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}

export default App;
