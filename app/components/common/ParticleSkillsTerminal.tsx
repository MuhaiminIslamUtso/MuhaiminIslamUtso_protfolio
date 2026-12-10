"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { skillCategories } from "@/app/data/skills";

const ALL_SKILLS: string[] = skillCategories.flatMap((cat) =>
  cat.skills.map((skill) => skill.name)
);

interface Particle {
  sx: number;
  sy: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  ox: number;
  oy: number;
  delay: number;
  span: number;
  windX: number;
  windY: number;
  size: number;
  tone: 0 | 1; // 0 = cream (#F0EED9), 1 = sage (#AAB7A6)
}

interface TargetPoint {
  x: number;
  y: number;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function computeSkillLinesAndFont(
  skill: string,
  width: number,
  height: number,
  fontFamily: string,
  measureCtx: CanvasRenderingContext2D
): { lines: string[]; fontSize: number; lineHeight: number } {
  const maxW = Math.max(60, width - 32);
  const maxH = Math.max(60, height - 36);
  let fontSize = Math.round(Math.min(44, Math.max(24, width * 0.095)));

  const tokens = skill.trim().split(/\s+/);
  let lines: string[] = [skill];

  // Try whole-word wrapping if single line overflows box width
  measureCtx.font = `700 ${fontSize}px ${fontFamily}`;
  if (measureCtx.measureText(skill).width > maxW && tokens.length >= 2) {
    // Ensure largest individual word fits
    const widestWord = Math.max(
      ...tokens.map((w) => measureCtx.measureText(w).width)
    );
    if (widestWord > maxW) {
      fontSize = Math.max(16, Math.floor(fontSize * (maxW / widestWord)));
      measureCtx.font = `700 ${fontSize}px ${fontFamily}`;
    }

    const wrapped: string[] = [];
    let current = "";
    for (const token of tokens) {
      const candidate = current ? `${current} ${token}` : token;
      if (measureCtx.measureText(candidate).width <= maxW) {
        current = candidate;
      } else {
        if (current) wrapped.push(current);
        current = token;
      }
    }
    if (current) wrapped.push(current);
    lines = wrapped;
  }

  // Scale font down cleanly if any line still exceeds width or total height
  let widestLine = Math.max(...lines.map((l) => measureCtx.measureText(l).width));
  if (widestLine > maxW) {
    fontSize = Math.max(15, Math.floor(fontSize * (maxW / widestLine)));
    measureCtx.font = `700 ${fontSize}px ${fontFamily}`;
  }

  let lineHeight = Math.round(fontSize * 1.22);
  if (lines.length * lineHeight > maxH) {
    fontSize = Math.max(15, Math.floor(maxH / lines.length / 1.22));
    lineHeight = Math.round(fontSize * 1.22);
  }

  widestLine = Math.max(...lines.map((l) => measureCtx.measureText(l).width));
  if (widestLine > maxW) {
    fontSize = Math.max(14, Math.floor(fontSize * (maxW / widestLine)));
    lineHeight = Math.round(fontSize * 1.22);
  }

  return { lines, fontSize, lineHeight };
}

function sampleSkillPoints(
  skill: string,
  width: number,
  height: number,
  dpr: number,
  fontFamily: string
): TargetPoint[] {
  if (typeof document === "undefined" || width <= 0 || height <= 0) return [];

  const off = document.createElement("canvas");
  const backingW = Math.max(1, Math.round(width * dpr));
  const backingH = Math.max(1, Math.round(height * dpr));
  off.width = backingW;
  off.height = backingH;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const { lines, fontSize, lineHeight } = computeSkillLinesAndFont(
    skill,
    width,
    height,
    fontFamily,
    ctx
  );

  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, i) => {
    ctx.fillText(line, width / 2, startY + i * lineHeight);
  });

  const img = ctx.getImageData(0, 0, backingW, backingH).data;
  const points: TargetPoint[] = [];

  // Sample every ~1.25 CSS px so punctuation & thin stems (C#, C++, Node.js) stay complete
  const stepPx = Math.max(1, Math.round(1.25 * dpr));

  for (let py = 0; py < backingH; py += stepPx) {
    for (let px = 0; px < backingW; px += stepPx) {
      if (img[(py * backingW + px) * 4 + 3] > 88) {
        points.push({ x: px / dpr, y: py / dpr });
      }
    }
  }

  // Deterministic Fisher-Yates shuffle so 1:1 coverage fills every letter evenly
  for (let i = points.length - 1; i > 0; i--) {
    const j = (i * 2654435761) % (i + 1);
    const tmp = points[i];
    points[i] = points[j];
    points[j] = tmp;
  }

  return points;
}

export default function ParticleSkillsTerminal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const skillListForSR = useMemo(() => ALL_SKILLS, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const MORPH_MS = 900;
    const HOLD_MS = 1200;

    let cancelled = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let skillIndex = 0; // Always starts at first skill on Home reload / return
    let phase: "morph" | "hold" = "morph";
    let phaseElapsed = 0;
    let lastTs = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;
    let fontFamily = '"Inter", system-ui, -apple-system, sans-serif';

    const pointer = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number) => {
      const count = w < 480 ? 1500 : w < 800 ? 2400 : 3200;
      const points = sampleSkillPoints(
        ALL_SKILLS[skillIndex],
        w,
        h,
        dpr,
        fontFamily
      );
      const next: Particle[] = new Array(count);

      for (let i = 0; i < count; i++) {
        const pt =
          points.length > 0
            ? points[i % points.length]
            : { x: w / 2, y: h / 2 };

        const angle = (i * 2.39996) % (Math.PI * 2);
        const radius = 32 + (i % 55) * 2.2;
        const sx = Math.max(
          8,
          Math.min(w - 8, w / 2 + Math.cos(angle) * radius * 1.45)
        );
        const sy = Math.max(
          8,
          Math.min(h - 8, h / 2 + Math.sin(angle) * radius * 0.8)
        );
        const delay = (i % 23) * 0.0095;
        const span = Math.max(0.6, 1 - delay - (i % 7) * 0.015);

        next[i] = {
          sx,
          sy,
          x: sx,
          y: sy,
          tx: pt.x,
          ty: pt.y,
          ox: 0,
          oy: 0,
          delay,
          span,
          windX: (18 + (i % 28)) * (i % 2 === 0 ? 1 : 0.72),
          windY: Math.sin(i * 0.73) * (18 + (i % 18)),
          size: w < 480 ? 1.05 + (i % 4) * 0.2 : 1.1 + (i % 5) * 0.2,
          tone: i % 10 < 7 ? 0 : 1,
        };
      }

      particles = next;
      phase = "morph";
      phaseElapsed = 0;
    };

    const assignNextSkillTargets = () => {
      skillIndex = (skillIndex + 1) % ALL_SKILLS.length;
      const points = sampleSkillPoints(
        ALL_SKILLS[skillIndex],
        width,
        height,
        dpr,
        fontFamily
      );
      if (points.length === 0) return;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.sx = p.x;
        p.sy = p.y;
        const pt = points[i % points.length];
        p.tx = pt.x;
        p.ty = pt.y;
        p.delay = ((i * 7) % 23) * 0.0095;
        p.span = Math.max(0.6, 1 - p.delay - ((i * 3) % 9) * 0.015);
        p.windX = 16 + ((i * 11) % 30);
        p.windY = Math.sin(i * 0.73) * (16 + (i % 20));
      }

      phase = "morph";
      phaseElapsed = 0;
    };

    const syncSizeAndParticles = () => {
      const rect = container.getBoundingClientRect();
      const nextW = Math.max(1, Math.floor(rect.width));
      const nextH = Math.max(1, Math.floor(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 3);
      if (nextW === width && nextH === height && nextDpr === dpr && particles.length > 0) {
        return;
      }

      width = nextW;
      height = nextH;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles(width, height);
    };

    const frame = (ts: number) => {
      if (cancelled || !isInView || !isTabVisible) {
        rafId = 0;
        lastTs = 0;
        return;
      }

      const dt = lastTs === 0 ? 16 : Math.min(48, ts - lastTs);
      lastTs = ts;
      phaseElapsed += dt;

      if (phase === "morph" && phaseElapsed >= MORPH_MS) {
        phase = "hold";
        phaseElapsed = 0;
      } else if (phase === "hold" && phaseElapsed >= HOLD_MS) {
        assignNextSkillTargets();
      }

      ctx.clearRect(0, 0, width, height);

      const globalT = phase === "morph" ? Math.min(1, phaseElapsed / MORPH_MS) : 1;
      const repelRadius = 64;
      const repelRadiusSq = repelRadius * repelRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let baseX: number;
        let baseY: number;

        if (phase === "morph") {
          const u = Math.max(0, Math.min(1, (globalT - p.delay) / p.span));
          const e = easeInOutCubic(u);
          const wave = Math.sin(u * Math.PI);
          baseX = p.sx + (p.tx - p.sx) * e + wave * p.windX;
          baseY = p.sy + (p.ty - p.sy) * e + wave * p.windY;
        } else {
          baseX = p.tx;
          baseY = p.ty;
        }

        if (pointer.active) {
          const dx = baseX + p.ox - pointer.x;
          const dy = baseY + p.oy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.1 && distSq < repelRadiusSq) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius) * 4.8;
            p.ox += (dx / dist) * force;
            p.oy += (dy / dist) * force;
          }
        }

        p.ox *= 0.87;
        p.oy *= 0.87;
        p.x = baseX + p.ox;
        p.y = baseY + p.oy;
      }

      // Soft ambient glow halo pass (lightweight 4-batch render for crisp 60fps)
      ctx.fillStyle = "rgba(240, 238, 217, 0.11)";
      ctx.beginPath();
      for (let i = 0; i < particles.length; i += 2) {
        const p = particles[i];
        const r = p.size + 1.15;
        ctx.rect(p.x - r, p.y - r, r * 2, r * 2);
      }
      ctx.fill();

      // Cream sand grains across subtle opacity variations
      const creamBuckets = [0.68, 0.85, 0.98];
      for (let b = 0; b < creamBuckets.length; b++) {
        ctx.fillStyle = `rgba(240, 238, 217, ${creamBuckets[b]})`;
        ctx.beginPath();
        for (let i = b; i < particles.length; i += creamBuckets.length) {
          const p = particles[i];
          if (p.tone !== 0) continue;
          ctx.rect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
        }
        ctx.fill();
      }

      // Sage sand grains
      ctx.fillStyle = "rgba(170, 183, 166, 0.86)";
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.tone !== 1) continue;
        ctx.rect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }
      ctx.fill();

      rafId = requestAnimationFrame(frame);
    };

    const ensureRunning = () => {
      if (!cancelled && !rafId && isInView && isTabVisible && particles.length > 0) {
        lastTs = 0;
        rafId = requestAnimationFrame(frame);
      }
    };

    let io: IntersectionObserver | null = null;
    let ro: ResizeObserver | null = null;
    let mountedLoaderWait = false;

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        ensureRunning();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const updatePointerFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) {
        updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => {
      pointer.active = false;
    };

    const startAfterFonts = () => {
      if (cancelled) return;
      const computedFont = getComputedStyle(container).fontFamily;
      if (computedFont) fontFamily = computedFont;

      syncSizeAndParticles();

      io = new IntersectionObserver(
        (entries) => {
          isInView = entries[0]?.isIntersecting ?? true;
          if (isInView) {
            ensureRunning();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      ro = new ResizeObserver(() => syncSizeAndParticles());
      ro.observe(container);

      document.addEventListener("visibilitychange", onVisibilityChange);
      canvas.addEventListener("pointermove", onPointerMove, { passive: true });
      canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
      canvas.addEventListener("touchstart", onTouchStart, { passive: true });
      canvas.addEventListener("touchmove", onTouchMove, { passive: true });
      canvas.addEventListener("touchend", onTouchEnd, { passive: true });
      canvas.addEventListener("touchcancel", onTouchEnd, { passive: true });

      ensureRunning();
    };

    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    fontsReady.then(() => {
      if (cancelled) return;
      const loaderEl = document.querySelector('[data-mu-loading-screen="true"]');
      if (loaderEl) {
        mountedLoaderWait = true;
        window.addEventListener("mu:loader-done", startAfterFonts, { once: true });
      } else {
        startAfterFonts();
      }
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (mountedLoaderWait) {
        window.removeEventListener("mu:loader-done", startAfterFonts);
      }
      io?.disconnect();
      ro?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [reducedMotion]);

  return (
    <div
      className="liquid-glass rounded-xl font-mono text-xs sm:text-sm max-w-full"
      role="region"
      aria-label="Skills showcase terminal"
    >
      {/* Preserved Terminal Header Bar */}
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#102330]/90 border-b border-[#AAB7A6]/20">
        <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/35 flex-shrink-0" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/60 flex-shrink-0" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#F0EED9]/85 flex-shrink-0" aria-hidden="true" />
        <span className="ml-2 text-[#AAB7A6] text-xs truncate">bash — //skills</span>
      </div>

      {/* Screen-reader & SEO static list */}
      <ul className="sr-only">
        {skillListForSR.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      {/* One-by-One Particle Sand Canvas OR Static Reduced-Motion Fallback */}
      {reducedMotion ? (
        <div className="p-4 sm:p-5 bg-[#091722]/75 min-h-[220px] sm:min-h-[250px] lg:min-h-[270px] flex flex-wrap content-center gap-x-3 gap-y-2 text-xs sm:text-sm leading-relaxed">
          {skillListForSR.map((skill, idx) => (
            <span
              key={skill}
              className={`whitespace-nowrap ${idx % 2 === 0 ? "text-[#F0EED9]" : "text-[#AAB7A6]"}`}
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <div
          ref={containerRef}
          className="relative w-full h-[220px] sm:h-[250px] lg:h-[270px] bg-[#091722]/75 overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="block w-full h-full touch-pan-y select-none cursor-crosshair"
          />
        </div>
      )}
    </div>
  );
}
