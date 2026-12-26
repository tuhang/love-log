import { useEffect, useRef } from "react";
import type { ColorScheme } from "@/lib/theme";

interface AmbientCanvasProps {
  scheme: ColorScheme;
  paused: boolean;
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

/**
 * Lightweight interactive click-burst layer sitting over WebGLAtmosphere.
 * Only runs its rAF loop while active bursts exist, keeping idle CPU usage at 0%.
 */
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
    let reduced = reduceQuery.matches;
    const bursts: BurstSpark[] = [];
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = schemeRef.current === "dark";

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.045;
        b.vx *= 0.985;
        b.life += 1;

        const opacity = Math.max(0, 1 - b.life / b.maxLife);
        ctx.fillStyle = isDark
          ? `rgba(240, 118, 147, ${opacity * 0.88})`
          : `rgba(179, 36, 71, ${opacity * 0.72})`;

        if (b.isHeart) {
          drawHeart(ctx, b.x, b.y, b.size);
        } else {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }

        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
        }
      }

      if (bursts.length > 0) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (pausedRef.current || reduced) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, select, dialog")) return;

      for (let i = 0; i < 12; i += 1) {
        const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.35;
        const speed = 1.4 + Math.random() * 2.4;
        bursts.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.7,
          size: 4 + Math.random() * 4.5,
          life: 0,
          maxLife: 40 + Math.random() * 18,
          isHeart: i % 2 === 0,
        });
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const handleReduce = (e: MediaQueryListEvent) => {
      reduced = e.matches;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", handlePointerDown);
    reduceQuery.addEventListener("change", handleReduce);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", handlePointerDown);
      reduceQuery.removeEventListener("change", handleReduce);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
}
