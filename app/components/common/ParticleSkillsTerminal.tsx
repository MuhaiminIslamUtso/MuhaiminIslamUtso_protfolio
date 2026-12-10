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

interface SkillTextLayout {
  lines: string[];
  fontSize: number;
  lineHeight: number;
  fontString: string;
  startY: number;
  boxHeight: number;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getBaseBoxHeight(width: number): number {
  if (width >= 1024) return 270;
  if (width >= 640) return 250;
  return 220;
}

function computeSkillLayout(
  skill: string,
  width: number,
  baseHeight: number,
  fontFamily: string,
  measureCtx: CanvasRenderingContext2D
): SkillTextLayout {
  const padX = 20;
  const padY = 28;
  const maxW = Math.max(60, width - padX * 2);

  let fontSize = Math.round(Math.min(42, Math.max(22, width * 0.088)));
  const tokens = skill.trim().split(/\s+/);

  // Ensure no single unbreakable token ever overflows horizontally
  measureCtx.font = `700 ${fontSize}px ${fontFamily}`;
  const widestWord = Math.max(
    ...tokens.map((word) => measureCtx.measureText(word).width)
  );
  if (widestWord > maxW) {
    fontSize = Math.max(14, Math.floor(fontSize * (maxW / widestWord)));
  }

  measureCtx.font = `700 ${fontSize}px ${fontFamily}`;

  // Wrap strictly at whole-word boundaries (never splitting a word across two lines)
  const lines: string[] = [];
  let currentLine = "";

  for (const token of tokens) {
    const candidate = currentLine ? `${currentLine} ${token}` : token;
    if (measureCtx.measureText(candidate).width <= maxW) {
      currentLine = candidate;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = token;
    }
  }
  if (currentLine) lines.push(currentLine);

  const lineHeight = Math.round(fontSize * 1.24);
  const totalTextHeight = lines.length * lineHeight;
  const boxHeight = Math.max(baseHeight, Math.ceil(totalTextHeight + padY * 2));
  const startY = boxHeight / 2 - ((lines.length - 1) * lineHeight) / 2;

  return {
    lines,
    fontSize,
    lineHeight,
    fontString: `700 ${fontSize}px ${fontFamily}`,
    startY,
    boxHeight,
  };
}

function sampleSkillPoints(
  layout: SkillTextLayout,
  width: number,
  dpr: number
): TargetPoint[] {
  if (typeof document === "undefined" || width <= 0 || layout.boxHeight <= 0) {
    return [];
  }

  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.round(width * dpr));
  off.height = Math.max(1, Math.round(layout.boxHeight * dpr));
  const offCtx = off.getContext("2d");
  if (!offCtx) return [];

  offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  offCtx.font = layout.fontString;
  offCtx.fillStyle = "#FFFFFF";
  offCtx.textAlign = "center";
  offCtx.textBaseline = "middle";

  layout.lines.forEach((line, i) => {
    offCtx.fillText(line, width / 2, layout.startY + i * layout.lineHeight);
  });

  const img = offCtx.getImageData(0, 0, off.width, off.height).data;
  const points: TargetPoint[] = [];
  const sampleStepPx = Math.max(2, Math.round(2 * dpr));

  for (let py = 0; py < off.height; py += sampleStepPx) {
    for (let px = 0; px < off.width; px += sampleStepPx) {
      const alpha = img[(py * off.width + px) * 4 + 3];
      if (alpha > 96) {
        points.push({ x: px / dpr, y: py / dpr });
      }
    }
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
    let skillIndex = 0; // Always starts from skill 0 on reload / return to Home
    let phase: "morph" | "hold" = "morph";
    let phaseElapsed = 0;
    let lastTs = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;
    let pointerRepelStrength = 0;
    let currentLayout: SkillTextLayout | null = null;
    let fontFamily = '"Inter", system-ui, -apple-system, sans-serif';

    const pointer = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];

    const syncCanvasDimensions = (w: number, h: number) => {
      dpr = Math.min(window.devicePixelRatio || 1, 3);
      width = w;
      height = h;
      container.style.height = `${h}px`;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const prepareSkillLayoutAndPoints = (index: number, w: number) => {
      const baseH = getBaseBoxHeight(w);
      const layout = computeSkillLayout(ALL_SKILLS[index], w, baseH, fontFamily, ctx);
      if (layout.boxHeight !== height || w !== width) {
        syncCanvasDimensions(w, layout.boxHeight);
      }
      currentLayout = layout;
      return sampleSkillPoints(layout, w, dpr);
    };

    const createParticlesForSize = (w: number) => {
      const count = w < 460 ? 1100 : w < 720 ? 1600 : 2100;
      const points = prepareSkillLayoutAndPoints(skillIndex, w);
      const next: Particle[] = new Array(count);

      for (let i = 0; i < count; i++) {
        const pt =
          points.length > 0
            ? points[(i * 7) % points.length]
            : { x: w / 2, y: height / 2 };
        const angle = (i * 2.39996) % (Math.PI * 2);
        const radius = 24 + (i % 45) * 2.4;
        const sx = Math.max(
          8,
          Math.min(w - 8, w / 2 + Math.cos(angle) * radius * 1.4)
        );
        const sy = Math.max(
          8,
          Math.min(height - 8, height / 2 + Math.sin(angle) * radius * 0.75)
        );
        const delay = (i % 19) * 0.012;
        const span = Math.max(0.58, 1 - delay - (i % 7) * 0.02);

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
          windX: (18 + (i % 26)) * (i % 2 === 0 ? 1 : 0.7),
          windY: (((i % 11) - 5) / 5) * (20 + (i % 18)),
          size: 0.9 + (i % 5) * 0.24,
          tone: i % 10 < 7 ? 0 : 1,
        };
      }

      particles = next;
      phase = "morph";
      phaseElapsed = 0;
    };

    const assignNextSkillTargets = () => {
      skillIndex = (skillIndex + 1) % ALL_SKILLS.length;
      const points = prepareSkillLayoutAndPoints(skillIndex, width);
      if (points.length === 0) return;

      const stride =
        points.length > particles.length
          ? points.length / particles.length
          : 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.sx = p.x;
        p.sy = p.y;
        const ptIdx =
          points.length > particles.length
            ? Math.min(points.length - 1, Math.floor(i * stride))
            : (i * 13) % points.length;
        const pt = points[ptIdx];
        p.tx = pt.x;
        p.ty = pt.y;
        p.delay = ((i * 7) % 23) * 0.0105;
        p.span = Math.max(0.58, 1 - p.delay - ((i * 3) % 9) * 0.015);
        p.windX = 16 + ((i * 11) % 32);
        p.windY = Math.sin(i * 0.73) * (18 + (i % 20));
      }

      phase = "morph";
      phaseElapsed = 0;
    };

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const nextW = Math.max(1, Math.floor(rect.width));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 3);
      if (nextW === width && nextDpr === dpr && currentLayout) return;
      createParticlesForSize(nextW);
    };

    const drawRealText = (alpha: number) => {
      if (!currentLayout || alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = currentLayout.fontString;
      ctx.fillStyle = "#F0EED9";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(170, 183, 166, 0.28)";
      ctx.shadowBlur = 10;

      currentLayout.lines.forEach((line, i) => {
        ctx.fillText(
          line,
          width / 2,
          currentLayout!.startY + i * currentLayout!.lineHeight
        );
      });
      ctx.restore();
    };

    const drawParticles = (alphaScale: number) => {
      if (alphaScale <= 0.01) return;

      // Subtle ambient glow halo pass
      ctx.fillStyle = `rgba(240, 238, 217, ${0.1 * alphaScale})`;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i += 2) {
        const p = particles[i];
        const r = p.size + 1.3;
        ctx.rect(p.x - r, p.y - r, r * 2, r * 2);
      }
      ctx.fill();

      // Cream sand grains across 3 subtle opacity buckets
      const creamAlphaBuckets = [0.62, 0.82, 0.96];
      for (let b = 0; b < creamAlphaBuckets.length; b++) {
        ctx.fillStyle = `rgba(240, 238, 217, ${creamAlphaBuckets[b] * alphaScale})`;
        ctx.beginPath();
        for (let i = b; i < particles.length; i += creamAlphaBuckets.length) {
          const p = particles[i];
          if (p.tone !== 0) continue;
          ctx.rect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
        }
        ctx.fill();
      }

      // Muted sage sand grains
      ctx.fillStyle = `rgba(170, 183, 166, ${0.84 * alphaScale})`;
      ctx.beginPath();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.tone !== 1) continue;
        ctx.rect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }
      ctx.fill();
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
      const repelRadius = 62;
      const repelRadiusSq = repelRadius * repelRadius;
      let maxOffset = 0;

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

        const absOx = Math.abs(p.ox) + Math.abs(p.oy);
        if (absOx > maxOffset) maxOffset = absOx;
      }

      // Smooth cross-fade into crisp real vector text on settle, and particles during morph/pointer deflection
      const targetInteractive = pointer.active || maxOffset > 1.2 ? 1 : 0;
      pointerRepelStrength += (targetInteractive - pointerRepelStrength) * 0.22;

      if (phase === "hold") {
        const enterT = Math.min(1, phaseElapsed / 140);
        const exitT =
          phaseElapsed > HOLD_MS - 140
            ? Math.max(0, (HOLD_MS - phaseElapsed) / 140)
            : 1;
        const steadyTextAlpha = Math.min(enterT, exitT);
        const finalTextAlpha = steadyTextAlpha * (1 - pointerRepelStrength);
        const finalParticleAlpha = Math.max(1 - steadyTextAlpha, pointerRepelStrength);

        drawRealText(finalTextAlpha);
        drawParticles(finalParticleAlpha);
      } else {
        // Reveal smooth text blend right at final 10% of morph arrival (when not deflecting)
        const arriveBlend =
          globalT > 0.88 ? ((globalT - 0.88) / 0.12) * (1 - pointerRepelStrength) : 0;
        drawRealText(arriveBlend);
        drawParticles(1 - arriveBlend);
      }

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

    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    fontsReady.then(() => {
      if (cancelled) return;
      const computed = getComputedStyle(container).fontFamily;
      if (computed) fontFamily = computed;

      handleResize();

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

      ro = new ResizeObserver(() => handleResize());
      ro.observe(container);

      document.addEventListener("visibilitychange", onVisibilityChange);
      canvas.addEventListener("pointermove", onPointerMove, { passive: true });
      canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
      canvas.addEventListener("touchstart", onTouchStart, { passive: true });
      canvas.addEventListener("touchmove", onTouchMove, { passive: true });
      canvas.addEventListener("touchend", onTouchEnd, { passive: true });
      canvas.addEventListener("touchcancel", onTouchEnd, { passive: true });

      ensureRunning();
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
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

      {/* Particle Canvas Area OR Static Reduced-Motion Fallback */}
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
          className="relative w-full min-h-[220px] sm:min-h-[250px] lg:min-h-[270px] bg-[#091722]/75 overflow-hidden"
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
