"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";
import { profile } from "@/app/data/profile";
import TerminalWindow from "@/app/components/common/TerminalWindow";
import LiquidGlassButton from "@/app/components/common/LiquidGlassButton";

const NAME_WORDS: { text: string; className?: string; startIndex: number }[] = [
  { text: "Muhaimin", startIndex: 0 },
  { text: "Islam", className: "text-[#AAB7A6]", startIndex: 8 },
  { text: "Utso", className: "text-[#AAB7A6]", startIndex: 13 },
];

const REAL_LETTERS = NAME_WORDS.flatMap((w) => w.text.split(""));
const DECODE_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$<>_";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

  const [typedCount, setTypedCount] = useState<number>(0);
  const [showCursor, setShowCursor] = useState<boolean>(false);
  const [displayLetters, setDisplayLetters] = useState<string[]>(REAL_LETTERS);
  const typingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cursorHideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const decodeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isTypingDoneRef = useRef<boolean>(false);
  const isDecodingRef = useRef<boolean>(false);

  const startDecode = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayLetters(REAL_LETTERS);
      return;
    }
    if (!isTypingDoneRef.current || isDecodingRef.current) return;

    if (decodeTimerRef.current) {
      clearInterval(decodeTimerRef.current);
      decodeTimerRef.current = null;
    }

    isDecodingRef.current = true;
    const totalDuration = 1350;
    const startDelay = 160;
    const startTime = performance.now();

    const tick = () => {
      const elapsed = performance.now() - startTime;
      const lockedCount =
        elapsed <= startDelay
          ? 0
          : Math.min(
              REAL_LETTERS.length,
              Math.floor(
                ((elapsed - startDelay) / (totalDuration - startDelay)) *
                  REAL_LETTERS.length
              )
            );

      const next = REAL_LETTERS.map((realChar, i) => {
        if (i < lockedCount) return realChar;
        return DECODE_POOL[Math.floor(Math.random() * DECODE_POOL.length)];
      });

      setDisplayLetters(next);

      if (lockedCount >= REAL_LETTERS.length) {
        if (decodeTimerRef.current) {
          clearInterval(decodeTimerRef.current);
          decodeTimerRef.current = null;
        }
        isDecodingRef.current = false;
      }
    };

    tick();
    decodeTimerRef.current = setInterval(tick, 40);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = setTimeout(() => {
        setTypedCount(REAL_LETTERS.length);
        setDisplayLetters(REAL_LETTERS);
        setShowCursor(false);
        isTypingDoneRef.current = true;
      }, 0);
      return () => clearTimeout(id);
    }

    isTypingDoneRef.current = false;
    isDecodingRef.current = false;
    let started = false;

    const beginTyping = () => {
      if (started) return;
      started = true;
      setTypedCount(0);
      setDisplayLetters(REAL_LETTERS);
      setShowCursor(true);

      let current = 0;
      typingTimerRef.current = setInterval(() => {
        current += 1;
        setTypedCount(current);

        if (current >= REAL_LETTERS.length) {
          if (typingTimerRef.current) {
            clearInterval(typingTimerRef.current);
            typingTimerRef.current = null;
          }
          cursorHideTimerRef.current = setTimeout(() => {
            setShowCursor(false);
            isTypingDoneRef.current = true;
          }, 450);
        }
      }, 90);
    };

    const loaderEl = document.querySelector('[data-mu-loading-screen="true"]');
    const onLoaderDone = () => beginTyping();

    if (loaderEl) {
      window.addEventListener("mu:loader-done", onLoaderDone, { once: true });
    } else {
      beginTyping();
    }

    return () => {
      window.removeEventListener("mu:loader-done", onLoaderDone);
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
      if (cursorHideTimerRef.current) {
        clearTimeout(cursorHideTimerRef.current);
        cursorHideTimerRef.current = null;
      }
      if (decodeTimerRef.current) {
        clearInterval(decodeTimerRef.current);
        decodeTimerRef.current = null;
      }
      isDecodingRef.current = false;
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ctx: { revert?: () => void } = {};

    import("gsap").then(({ default: gsap }) => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          subRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 }
        )
          .fromTo(
            descRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5 },
            "-=0.35"
          )
          .fromTo(
            btnsRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5 },
            "-=0.3"
          )
          .fromTo(
            termRef.current,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.6 },
            "-=0.45"
          );
      }, heroRef);
    });

    return () => {
      ctx.revert?.();
    };
  }, []);

  const terminalLines = [
    "$ whoami",
    ">> Muhaimin Islam Utso (MU)",
    "$ cat role.txt",
    ">> Full-Stack Developer | AIUB CSE Student",
    "$ ls ./stack/",
    "  Next.js  React  TypeScript  Node.js",
    "  NestJS  ASP.NET Core (C#)  SQL Server",
    "$ git status",
    ">> Building scalable, maintainable systems",
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[calc(100vh-5rem)] lg:min-h-[86vh] flex items-center overflow-hidden bg-[#091722]"
      aria-label="Hero section"
    >
      {/* Subtle geometric structural backdrop */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(rgba(170, 183, 166, 0.14) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(170, 183, 166, 0.14) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Hero Content */}
          <div className="space-y-5 sm:space-y-6 min-w-0">
            {/* Greeting pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#102330]/80 backdrop-blur-md border border-[#AAB7A6]/20 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#F0EED9] flex-shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-xs text-[#AAB7A6]">
                HELLO, WORLD! I&apos;M
              </span>
            </div>

            {/* Full Name Heading (Typing reveal after loader + Terminal decode on hover/tap) */}
            <h1
              aria-label="Muhaimin Islam Utso"
              onMouseEnter={(e) => {
                if (typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                  e.stopPropagation();
                  startDecode();
                }
              }}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") {
                  startDecode();
                }
              }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F0EED9] leading-tight select-none cursor-default"
            >
              <span className="sr-only">Muhaimin Islam Utso</span>
              <span aria-hidden="true">
                {NAME_WORDS.map((word, wordIdx) => (
                  <span key={word.text}>
                    {wordIdx > 0 && " "}
                    <span className={`inline-block whitespace-nowrap ${word.className ?? ""}`}>
                      {word.text.split("").map((realChar, charIdx) => {
                        const globalIdx = word.startIndex + charIdx;
                        const isTyped = globalIdx < typedCount;
                        const shownChar = displayLetters[globalIdx] ?? realChar;
                        const showCaretHere =
                          showCursor &&
                          ((typedCount === 0 && globalIdx === 0) ||
                            (typedCount > 0 && globalIdx === typedCount - 1));

                        return (
                          <span key={charIdx} className="relative inline-block">
                            <span className="invisible">{realChar}</span>
                            <span
                              className={`hero-name-glyph absolute inset-0 flex items-center justify-center ${
                                isTyped ? "opacity-100" : "opacity-0"
                              }`}
                            >
                              {shownChar}
                            </span>
                            {showCaretHere && (
                              <span
                                aria-hidden="true"
                                className={`hero-name-cursor terminal-cursor pointer-events-none absolute top-[0.08em] h-[0.88em] !m-0 ${
                                  typedCount === 0 ? "-left-[3px]" : "-right-[3px]"
                                }`}
                              />
                            )}
                          </span>
                        );
                      })}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            {/* Subtitle */}
            <p
              ref={subRef}
              className="font-mono text-[#F0EED9] text-base sm:text-lg font-medium"
            >
              {profile.identity}
            </p>

            {/* Bio */}
            <p
              ref={descRef}
              className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed max-w-lg"
            >
              {profile.bio}
            </p>

            {/* Liquid Glass Interactive Buttons + Socials */}
            <div ref={btnsRef} className="space-y-3 pt-1">
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                <LiquidGlassButton href="/projects" variant="primary" size="lg">
                  <span>Explore My Projects</span>
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </LiquidGlassButton>
                <LiquidGlassButton href="/about" variant="secondary" size="lg">
                  About Me
                </LiquidGlassButton>
                <LiquidGlassButton href="/contact" variant="glass" size="lg">
                  Contact Me
                </LiquidGlassButton>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <LiquidGlassButton
                  href={profile.github}
                  external
                  variant="glass"
                  size="sm"
                  ariaLabel="View GitHub profile (opens in new tab)"
                >
                  <Github size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>GitHub</span>
                </LiquidGlassButton>
                <LiquidGlassButton
                  href={profile.linkedin}
                  external
                  variant="glass"
                  size="sm"
                  ariaLabel="View LinkedIn profile (opens in new tab)"
                >
                  <Linkedin size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>LinkedIn</span>
                </LiquidGlassButton>
                <LiquidGlassButton
                  href={profile.facebook}
                  external
                  variant="glass"
                  size="sm"
                  ariaLabel="View Facebook profile (opens in new tab)"
                >
                  <Facebook size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>Facebook</span>
                </LiquidGlassButton>
              </div>
            </div>

            {/* University badge */}
            <div className="flex items-center gap-2 pt-1">
              <span className="font-mono text-xs text-[#AAB7A6] break-words">
                <span className="text-[#F0EED9]">@</span> {profile.university}
              </span>
            </div>
          </div>

          {/* Right / Mobile Stacked: Typing Terminal */}
          <div ref={termRef} className="min-w-0">
            <TerminalWindow
              lines={terminalLines}
              title="bash — mu@portfolio"
              showCursor
              animateTyping
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator (desktop only) */}
      <div
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-bounce"
        aria-hidden="true"
      >
        <span className="text-[#AAB7A6] text-xs font-mono">scroll</span>
        <div className="w-px h-6 bg-[#AAB7A6]/45" />
      </div>
    </section>
  );
}
