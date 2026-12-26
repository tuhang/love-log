import { useEffect, useRef } from "react";
import type { ColorScheme } from "@/lib/theme";

interface WebGLAtmosphereProps {
  scheme: ColorScheme;
  paused: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Custom GLSL fragment shader rendering liquid silk light ribbons + starlight dust.
 * Smoothly morphs between Editorial Porcelain Daylight (u_dark = 0) and Velvet Starlight Cinema (u_dark = 1).
 */
const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_dark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

    vec2 mouseOffset = (u_mouse - 0.5) * 0.35;
    float t = u_time * 0.14;

    // Domain-warped organic silk waves
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t, t * 0.5) + mouseOffset),
      fbm(p * 1.45 + vec2(-t * 0.6, t * 0.8) + vec2(4.2, 1.7))
    );
    float f = fbm(p * 1.85 + 1.8 * q + vec2(t * 0.3, -t * 0.25));

    // Light palette: Gallery Porcelain + Iridescent Rose Silk + Pale Champagne
    vec3 lightBase = vec3(0.965, 0.957, 0.961);
    vec3 lightRose = vec3(0.955, 0.855, 0.886);
    vec3 lightGold = vec3(0.975, 0.925, 0.895);
    vec3 lightCol = mix(lightBase, lightRose, smoothstep(0.28, 0.78, f) * 0.78);
    lightCol = mix(lightCol, lightGold, smoothstep(0.45, 0.88, q.x) * 0.5);

    // Dark palette: Velvet Obsidian + Deep Crimson Silk + Midnight Indigo + Warm Starlight
    vec3 darkBase = vec3(0.031, 0.035, 0.058);
    vec3 darkIndigo = vec3(0.075, 0.088, 0.165);
    vec3 darkCrimson = vec3(0.285, 0.075, 0.138);
    vec3 darkGold = vec3(0.32, 0.20, 0.17);
    vec3 darkCol = mix(darkBase, darkIndigo, smoothstep(0.2, 0.72, f) * 0.9);
    darkCol = mix(darkCol, darkCrimson, smoothstep(0.44, 0.84, q.y) * 0.72);
    darkCol = mix(darkCol, darkGold, smoothstep(0.62, 0.92, f * q.x) * 0.42);

    // Pointer-following soft cinema spotlight
    float dist = length(uv - u_mouse);
    float glow = exp(-dist * dist * 5.5);
    lightCol += vec3(0.04, 0.015, 0.025) * glow;
    darkCol += vec3(0.14, 0.048, 0.078) * glow;

    // Subtle crisp starlight shimmer in dark mode
    if (u_dark > 0.01) {
      vec2 grid = floor(gl_FragCoord.xy * 0.045);
      vec2 local = fract(gl_FragCoord.xy * 0.045) - 0.5;
      float rnd = hash(grid);
      if (rnd > 0.988) {
        float twinkle = 0.55 + 0.45 * sin(u_time * (1.2 + rnd * 3.0) + rnd * 60.0);
        float star = smoothstep(0.16, 0.0, length(local)) * twinkle * u_dark;
        darkCol += vec3(0.98, 0.91, 0.94) * star * 0.85;
      }
    }

    vec3 finalColor = mix(lightCol, darkCol, u_dark);

    // Delicate vignette for cinema depth
    float vig = smoothstep(1.35, 0.25, length(p));
    finalColor *= mix(0.95, 1.0, vig);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WebGLAtmosphere({ scheme, paused }: WebGLAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const schemeRef = useRef<ColorScheme>(scheme);
  const pausedRef = useRef<boolean>(paused);

  schemeRef.current = scheme;
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uDark = gl.getUniformLocation(program, "u_dark");

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reduceQuery.matches;

    const targetMouse = { x: 0.62, y: 0.56 };
    const currentMouse = { x: 0.62, y: 0.56 };
    let currentDark = schemeRef.current === "dark" ? 1.0 : 0.0;
    let elapsedTime = 12.0;
    let lastTimestamp = performance.now();

    const resize = () => {
      // Half-res render scaled smoothly to full screen keeps 60fps effortless on all GPUs
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.floor(window.innerWidth * dpr * 0.65);
      const h = Math.floor(window.innerHeight * dpr * 0.65);
      canvas.width = Math.max(1, w);
      canvas.height = Math.max(1, h);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = e.clientX / Math.max(1, window.innerWidth);
      targetMouse.y = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    };

    const handleReduce = (e: MediaQueryListEvent) => {
      reduced = e.matches;
    };

    let rafId = 0;

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      const targetDark = schemeRef.current === "dark" ? 1.0 : 0.0;
      currentDark += (targetDark - currentDark) * (reduced ? 1.0 : 0.08);

      if (!pausedRef.current && !reduced) {
        elapsedTime += dt;
        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.04;
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.04;
      }

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsedTime);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
      gl.uniform1f(uDark, currentDark);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    reduceQuery.addEventListener("change", handleReduce);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      reduceQuery.removeEventListener("change", handleReduce);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
