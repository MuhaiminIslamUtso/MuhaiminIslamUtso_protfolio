"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";
import { profile } from "@/app/data/profile";
import TerminalWindow from "@/app/components/common/TerminalWindow";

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
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7 }
        )
          .fromTo(
            subRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55 },
            "-=0.4"
          )
          .fromTo(
            descRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55 },
            "-=0.35"
          )
          .fromTo(
            btnsRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55 },
            "-=0.3"
          )
          .fromTo(
            termRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.65 },
            "-=0.5"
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
      className="relative min-h-[calc(100vh-4rem)] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#091722]"
      aria-label="Hero section"
    >
      {/* Minimal structural hairline grid backdrop */}
      <div
        className="absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(rgba(170, 183, 166, 0.14) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(170, 183, 166, 0.14) 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="space-y-5 sm:space-y-6 min-w-0">
            {/* Greeting label */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#102330] border border-[#AAB7A6]/20 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#F0EED9] flex-shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-xs text-[#AAB7A6]">
                HELLO, WORLD! I&apos;M
              </span>
            </div>

            {/* Main heading */}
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

            {/* Description */}
            <p
              ref={descRef}
              className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed max-w-lg"
            >
              {profile.bio}
            </p>

            {/* Buttons: Primary actions + Social row */}
            <div ref={btnsRef} className="space-y-3 pt-1">
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-[#F0EED9] text-[#091722] rounded-lg hover:bg-[#AAB7A6] transition-colors font-semibold text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091722]"
                >
                  Explore My Projects
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-transparent text-[#F0EED9] border border-[#AAB7A6]/40 rounded-lg hover:bg-[#142A38] hover:border-[#F0EED9] transition-colors font-medium text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091722]"
                >
                  About Me
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-transparent text-[#AAB7A6] border border-[#AAB7A6]/20 rounded-lg hover:text-[#F0EED9] hover:bg-[#142A38] transition-colors font-medium text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091722]"
                >
                  Contact Me
                </Link>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#102330] text-[#AAB7A6] border border-[#AAB7A6]/20 rounded-lg hover:text-[#F0EED9] hover:border-[#F0EED9]/40 transition-colors font-medium text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
                  aria-label="View GitHub profile (opens in new tab)"
                >
                  <Github size={15} />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#102330] text-[#AAB7A6] border border-[#AAB7A6]/20 rounded-lg hover:text-[#F0EED9] hover:border-[#F0EED9]/40 transition-colors font-medium text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
                  aria-label="View LinkedIn profile (opens in new tab)"
                >
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <a
                  href={profile.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#102330] text-[#AAB7A6] border border-[#AAB7A6]/20 rounded-lg hover:text-[#F0EED9] hover:border-[#F0EED9]/40 transition-colors font-medium text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
                  aria-label="View Facebook profile (opens in new tab)"
                >
                  <Facebook size={15} />
                  Facebook
                </a>
              </div>
            </div>

            {/* University badge */}
            <div className="flex items-center gap-2 pt-1">
              <span className="font-mono text-xs text-[#AAB7A6] break-words">
                <span className="text-[#F0EED9]">@</span> {profile.university}
              </span>
            </div>
          </div>

          {/* Right / Mobile Stacked: Terminal */}
          <div ref={termRef} className="min-w-0">
            <TerminalWindow
              lines={terminalLines}
              title="bash — utso@portfolio"
              showCursor
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator (desktop only to prevent mobile overlap) */}
      <div
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-bounce"
        aria-hidden="true"
      >
        <span className="text-[#AAB7A6] text-xs font-mono">scroll</span>
        <div className="w-px h-6 bg-[#AAB7A6]/50" />
      </div>
    </section>
  );
}
