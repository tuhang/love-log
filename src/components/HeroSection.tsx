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
  Confetti,
  Heart,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import type { CoupleConfig, PartnerProfile } from "@/config/couple";
import type { LoveElapsed } from "@/lib/temporal";

interface HeroSectionProps {
  config: CoupleConfig;
  elapsed: LoveElapsed | null;
  onCelebrate: () => void;
  onOpenCustomizer: () => void;
}

function PartnerAvatar({ partner }: { partner: PartnerProfile }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-line bg-subtle sm:h-28 sm:w-28">
      {!imgError && partner.avatar ? (
        <img
          src={partner.avatar}
          alt={`${partner.name}的头像`}
          width={112}
          height={112}
          fetchPriority="high"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-accent-soft text-2xl font-bold text-accent">
          {partner.name.slice(0, 1)}
        </div>
      )}
    </div>
  );
}

function CoupleTiltStage({ config }: { config: CoupleConfig }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(springX, [0, 1], [-6, 6]);
  const rotateX = useTransform(springY, [0, 1], [6, -6]);
  const glowX = useTransform(springX, [0, 1], ["15%", "85%"]);
  const glowY = useTransform(springY, [0, 1], ["15%", "85%"]);
  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${glowX} ${glowY}, rgba(240, 101, 135, 0.14), transparent 72%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
      className="w-full"
    >
      <motion.div
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-7"
      >
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { background: sheenBackground }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 flex flex-col gap-5">
          {/* Partner 1 */}
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface/75 p-4 transition-colors hover:border-line-strong">
            <PartnerAvatar partner={config.partner1} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold tracking-tight text-ink">
                  {config.partner1.name}
                </h2>
                <span className="text-xs font-medium text-accent">
                  {config.partner1.roleLabel}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {config.partner1.bio}
              </p>
              {config.partner1.links.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-3">
                  {config.partner1.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-medium text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Heartbeat Bridge */}
          <div className="flex items-center justify-center gap-4 py-0.5">
            <div className="h-px flex-1 bg-line" />
            <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink">
              <Heart
                size={16}
                weight="fill"
                className="heartbeat-pulse text-accent"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] tracking-tight text-muted">
                SINCE {config.firstMeetDate}
              </span>
            </div>
            <div className="h-px flex-1 bg-line" />
          </div>

          {/* Partner 2 */}
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface/75 p-4 transition-colors hover:border-line-strong">
            <PartnerAvatar partner={config.partner2} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold tracking-tight text-ink">
                  {config.partner2.name}
                </h2>
                <span className="text-xs font-medium text-accent">
                  {config.partner2.roleLabel}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {config.partner2.bio}
              </p>
              {config.partner2.links.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-3">
                  {config.partner2.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-medium text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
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

  const timeUnits = elapsed
    ? [
        { label: "年", value: elapsed.years },
        { label: "月", value: elapsed.months },
        { label: "天", value: elapsed.days },
        { label: "时", value: elapsed.hours },
        { label: "分", value: elapsed.minutes },
        { label: "秒", value: elapsed.seconds },
      ]
    : [
        { label: "年", value: 0 },
        { label: "月", value: 0 },
        { label: "天", value: 0 },
        { label: "时", value: 0 },
        { label: "分", value: 0 },
        { label: "秒", value: 0 },
      ];

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[calc(100dvh-4rem)] items-center py-12 md:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Headline, Live Temporal Counter, CTAs */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">
            {config.partner1.name} &amp; {config.partner2.name}
          </p>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.14]">
            {config.heroTitle}
          </h1>

          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted">
            {config.motto}
          </p>

          {/* Live Love Clock powered by Temporal */}
          <div className="glass-panel mt-7 rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-muted">
                {elapsed?.isFuture ? "距离那一天还有" : "我们已经并肩走过"}
              </span>
              {elapsed && (
                <time
                  dateTime={elapsed.isoDuration}
                  className="text-xs text-muted"
                >
                  {elapsed.formattedSummary}
                </time>
              )}
            </div>

            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-mono text-5xl font-semibold tracking-tight text-accent tabular-nums sm:text-6xl">
                {elapsed ? elapsed.totalDays.toLocaleString("zh-CN") : "---"}
              </span>
              <span className="text-lg font-medium text-ink">天</span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl border border-line bg-surface/80 px-2.5 py-2.5 text-center"
                >
                  <div className="font-mono text-xl font-semibold text-ink tabular-nums">
                    {String(unit.value).padStart(2, "0")}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-muted">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Primary + Secondary CTAs (single-line guaranteed) */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent-solid px-6 py-3 text-sm font-semibold text-accent-ink transition-all hover:bg-accent-hover active:scale-[0.98]"
            >
              <SlidersHorizontal size={17} weight="bold" aria-hidden="true" />
              定制你们的主页
            </button>

            <button
              type="button"
              onClick={onCelebrate}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface/80 px-5 py-3 text-sm font-semibold text-ink transition-all hover:border-accent/50 hover:text-accent active:scale-[0.98]"
            >
              <Confetti size={17} weight="duotone" aria-hidden="true" />
              放一场烟花
            </button>
          </div>
        </motion.div>

        {/* Right column: 3D Tilt Couple Portrait Stage */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <CoupleTiltStage config={config} />
        </motion.div>
      </div>
    </section>
  );
}
