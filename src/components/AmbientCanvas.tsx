import { useEffect, useRef } from "react";
import type { ColorScheme } from "@/lib/theme";

interface AmbientCanvasProps {
  scheme: ColorScheme;
  paused: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface BurstSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  isHeart: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(
    x - size / 2,
    y + (size + topCurveHeight) / 2,
    x,
    y + (size + topCurveHeight) / 1.2,
    x,
    y + size,
  );
  ctx.bezierCurveTo(
    x,
    y + (size + topCurveHeight) / 1.2,
    x + size / 2,
    y + (size + topCurveHeight) / 2,
    x + size / 2,
    y + topCurveHeight,
  );
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

export function AmbientCanvas({ scheme, paused }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const schemeRef = useRef<ColorScheme>(scheme);
  const pausedRef = useRef<boolean>(paused);

  schemeRef.current = scheme;
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reduceQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: Particle[] = [];
    const bursts: BurstSpark[] = [];
    const shootingStars: ShootingStar[] = [];

    const initParticles = () => {
      particles.length = 0;
      const count = Math.min(72, Math.max(28, Math.floor((width * height) / 22000)));
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18 - 0.04,
          radius: Math.random() * 1.6 + 0.7,
          alpha: Math.random() * 0.55 + 0.25,
          twinkleSpeed: Math.random() * 0.02 + 0.008,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();

    const handlePointerDown = (event: PointerEvent) => {
      if (pausedRef.current || reducedMotion) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, select, dialog")) return;

      for (let i = 0; i < 10; i += 1) {
        const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
        const speed = 1.2 + Math.random() * 2.2;
        bursts.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          size: 4 + Math.random() * 4.5,
          life: 0,
          maxLife: 38 + Math.random() * 20,
          isHeart: i % 2 === 0,
        });
      }
    };

    let frameId = 0;
    let tickCount = 0;

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = schemeRef.current === "dark";
      for (const p of particles) {
        ctx.fillStyle = isDark
          ? `rgba(245, 228, 240, ${p.alpha * 0.55})`
          : `rgba(194, 46, 85, ${p.alpha * 0.24})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      frameId = window.requestAnimationFrame(render);

      if (pausedRef.current || reducedMotion) {
        drawStaticFrame();
        return;
      }

      tickCount += 1;
      ctx.clearRect(0, 0, width, height);
      const isDark = schemeRef.current === "dark";

      // Ambient drifting stars (dark) or soft rose dust motes (light)
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        const alpha = p.alpha * twinkle;

        ctx.fillStyle = isDark
          ? `rgba(248, 232, 244, ${alpha * 0.72})`
          : `rgba(194, 46, 85, ${alpha * 0.28})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional gentle shooting star in dark mode
      if (isDark && tickCount % 260 === 0 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * width * 0.7 + width * 0.15,
          y: Math.random() * height * 0.3,
          vx: 5.5 + Math.random() * 2.5,
          vy: 2.2 + Math.random() * 1.4,
          length: 75 + Math.random() * 55,
          life: 0,
          maxLife: 46,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        const progress = s.life / s.maxLife;
        const opacity = Math.sin(progress * Math.PI) * 0.65;

        const grad = ctx.createLinearGradient(
          s.x,
          s.y,
          s.x - s.vx * (s.length / 8),
          s.y - s.vy * (s.length / 8),
        );
        grad.addColorStop(0, `rgba(255, 224, 236, ${opacity})`);
        grad.addColorStop(1, "rgba(255, 224, 236, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * (s.length / 8), s.y - s.vy * (s.length / 8));
        ctx.stroke();

        if (s.life >= s.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      // Interactive pointer click heart/spark bursts
      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.04;
        b.vx *= 0.98;
        b.life += 1;

        const opacity = Math.max(0, 1 - b.life / b.maxLife);
        ctx.fillStyle = isDark
          ? `rgba(240, 101, 135, ${opacity * 0.85})`
          : `rgba(194, 46, 85, ${opacity * 0.72})`;

        if (b.isHeart) {
          drawHeart(ctx, b.x, b.y, b.size);
        } else {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }

        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
        }
      }
    };

    const handleReduceChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) drawStaticFrame();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", handlePointerDown);
    reduceQuery.addEventListener("change", handleReduceChange);

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", handlePointerDown);
      reduceQuery.removeEventListener("change", handleReduceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
