"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";
import { profile } from "@/app/data/profile";
import TerminalWindow from "@/app/components/common/TerminalWindow";
import LiquidGlassButton from "@/app/components/common/LiquidGlassButton";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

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
          headingRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 }
        )
          .fromTo(
            subRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5 },
            "-=0.4"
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

            {/* Full Name Heading */}
            <h1
              ref={headingRef}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F0EED9] leading-tight break-words"
            >
              Muhaimin{" "}
              <span className="text-[#AAB7A6]">Islam Utso</span>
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
