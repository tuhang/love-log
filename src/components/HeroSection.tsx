import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  SlidersHorizontal,
  Sparkle,
} from "@phosphor-icons/react";
import type { CoupleConfig, PartnerProfile } from "@/config/couple";
import type { LoveElapsed } from "@/lib/temporal";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  config: CoupleConfig;
  elapsed: LoveElapsed | null;
  onCelebrate: () => void;
  onOpenCustomizer: () => void;
}

function MagneticButton({
  children,
  onClick,
  className,
}: {
  children: React.ReactNode;
  onClick: () => void;
  className: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduceMotion ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

function PortraitFrame({
  partner,
  active,
  onSelect,
  className,
}: {
  partner: PartnerProfile;
  active: boolean;
  onSelect: () => void;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group relative flex flex-col text-left transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        active ? "z-20" : "z-10 opacity-90 hover:opacity-100",
        className,
      )}
    >
      <div
        className={cn(
          "overflow-hidden rounded-sm border bg-surface p-2 shadow-2xl transition-all duration-500",
          active
            ? "border-accent/55 shadow-black/25"
            : "border-line shadow-black/15 group-hover:border-line-strong",
        )}
      >
        <div className="aspect-[4/5] w-full overflow-hidden bg-subtle">
          {!imgError && partner.avatar ? (
            <img
              src={partner.avatar}
              alt={`${partner.name}的肖像`}
              fetchPriority="high"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-accent-soft font-display text-5xl text-accent">
              {partner.name.slice(0, 1)}
            </div>
          )}
        </div>
        <div className="flex items-baseline justify-between gap-2 px-1 pt-2.5 pb-1">
          <span className="font-display text-lg font-medium text-ink">
            {partner.name}
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
            {partner.latinName}
          </span>
        </div>
      </div>
    </button>
  );
}

function EditorialPortraitDuet({ config }: { config: CoupleConfig }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [focusedPartner, setFocusedPartner] = useState<1 | 2>(1);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const springX = useSpring(pointerX, { stiffness: 140, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 140, damping: 24 });

  const rotateY = useTransform(springX, [0, 1], [-7, 7]);
  const rotateX = useTransform(springY, [0, 1], [6, -6]);
  const glowX = useTransform(springX, [0, 1], ["10%", "90%"]);
  const glowY = useTransform(springY, [0, 1], ["10%", "90%"]);
  const lightSweep = useMotionTemplate`radial-gradient(320px circle at ${glowX} ${glowY}, rgba(240, 118, 147, 0.16), transparent 70%)`;

  const activeProfile = focusedPartner === 1 ? config.partner1 : config.partner2;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective: 1200 }}
      className="relative"
    >
      <motion.div
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className="relative"
      >
        {/* Subtle ambient specular halo behind the duet */}
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { background: lightSweep }}
          className="pointer-events-none absolute -inset-6 rounded-3xl"
        />

        {/* Overlapping double-frame cinema portraits */}
        <div className="relative grid grid-cols-12 items-start pt-2">
          <div className="col-span-7">
            <PortraitFrame
              partner={config.partner1}
              active={focusedPartner === 1}
              onSelect={() => setFocusedPartner(1)}
            />
          </div>
          <div className="col-span-7 col-start-6 -mt-36 sm:-mt-44">
            <PortraitFrame
              partner={config.partner2}
              active={focusedPartner === 2}
              onSelect={() => setFocusedPartner(2)}
            />
          </div>
        </div>

        {/* Active partner fine-print editorial caption below the duet */}
        <div className="mt-5 border-t border-line pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-lg font-medium text-ink">
                {activeProfile.name}
              </span>
              <span className="text-xs font-medium text-accent">
                {activeProfile.roleLabel}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {activeProfile.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
            {activeProfile.bio}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function HeroSection({
  config,
  elapsed,
  onCelebrate,
  onOpenCustomizer,
}: HeroSectionProps) {
  const reduceMotion = useReducedMotion();

  const clockSegments = elapsed
    ? [
        { value: elapsed.years, unit: "年" },
        { value: elapsed.months, unit: "月" },
        { value: elapsed.days, unit: "日" },
        { value: elapsed.hours, unit: "时" },
        { value: elapsed.minutes, unit: "分" },
        { value: elapsed.seconds, unit: "秒" },
      ]
    : [
        { value: 0, unit: "年" },
        { value: 0, unit: "月" },
        { value: 0, unit: "日" },
        { value: 0, unit: "时" },
        { value: 0, unit: "分" },
        { value: 0, unit: "秒" },
      ];

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[calc(100dvh-4rem)] items-center py-8 md:py-10"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left editorial typography & sculptural counter */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            {config.partner1.name} &amp; {config.partner2.name} / SINCE{" "}
            {config.firstMeetDate}
          </p>

          {/* Sculptural serif day counter */}
          <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-display text-[clamp(4.6rem,11vw,8.2rem)] font-normal leading-[0.88] tracking-[-0.04em] text-ink tabular-nums">
              {elapsed ? elapsed.totalDays.toLocaleString("zh-CN") : "---"}
            </span>
            <div className="flex flex-col">
              <span className="font-display text-3xl italic text-accent sm:text-4xl">
                {elapsed?.isFuture ? "Days Until" : "Days Together"}
              </span>
              {elapsed && (
                <time
                  dateTime={elapsed.isoDuration}
                  className="mt-1 text-xs text-muted"
                >
                  {elapsed.formattedSummary}
                </time>
              )}
            </div>
          </div>

          {/* Architectural hairline live ticker (no clunky rounded boxes) */}
          <div className="mt-6 grid grid-cols-3 divide-x divide-line border-y border-line py-3.5 sm:grid-cols-6">
            {clockSegments.map((seg) => (
              <div key={seg.unit} className="px-2.5 text-center first:pl-0 last:pr-0">
                <span className="font-mono text-lg font-medium text-ink tabular-nums sm:text-xl">
                  {String(seg.value).padStart(2, "0")}
                </span>
                <span className="ml-1 text-[11px] text-muted">{seg.unit}</span>
              </div>
            ))}
          </div>

          <h1 className="mt-7 font-display text-3xl font-medium leading-[1.2] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            {config.heroTitle}
          </h1>

          <p className="mt-3.5 max-w-[50ch] text-sm leading-relaxed text-muted sm:text-base">
            {config.motto}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent-solid px-6 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover active:scale-[0.97]"
            >
              <SlidersHorizontal size={16} weight="bold" aria-hidden="true" />
              定制你们的纪念册
            </MagneticButton>

            <MagneticButton
              onClick={onCelebrate}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface/70 px-5 py-3 text-sm font-medium text-ink backdrop-blur-md transition-colors hover:border-accent/60 hover:text-accent active:scale-[0.97]"
            >
              <Sparkle size={16} weight="duotone" aria-hidden="true" />
              燃放星火
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right overlapping 3D portrait duet */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.82, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <EditorialPortraitDuet config={config} />
        </motion.div>
      </div>
    </section>
  );
}
