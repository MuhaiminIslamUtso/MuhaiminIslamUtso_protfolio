"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";
import BrandLogo from "@/app/components/common/BrandLogo";
import { profile } from "@/app/data/profile";
import { navItems } from "@/app/data/navigation";

export default function Footer() {
  const year = 2026;

  const half = Math.ceil(navItems.length / 2);
  const col1 = navItems.slice(0, half);
  const col2 = navItems.slice(half);

  const socialIconClass =
    "group liquid-btn min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#142A38]/65 border border-[#AAB7A6]/20 text-[#AAB7A6] hover:text-[#F0EED9] hover:border-[#F0EED9]/45 hover:bg-[#193445]/80 active:text-[#F0EED9] active:border-[#F0EED9]/45 active:bg-[#193445]/80 backdrop-blur-md shadow-[inset_0_1px_0_rgba(240,238,217,0.1)] transition-all";

  return (
    <footer
      className="bg-[#102330] border-t border-[#AAB7A6]/20 mt-auto"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Brand */}
          <div className="space-y-4 min-w-0">
            <BrandLogo variant="horizontal" size="sm" subtitle="Full-Stack Developer" className="max-w-full" />
            <p className="text-sm text-[#AAB7A6] leading-relaxed max-w-xs">
              {profile.identity}. Building practical, scalable software solutions every day.
            </p>
            <div className="flex items-center gap-2.5 flex-wrap">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={socialIconClass}
                aria-label="GitHub profile"
              >
                <Github size={17} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={socialIconClass}
                aria-label="LinkedIn profile"
              >
                <Linkedin size={17} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={socialIconClass}
                aria-label="Facebook profile"
              >
                <Facebook size={17} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
              </a>
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className={socialIconClass}
                  aria-label="Send email"
                >
                  <Mail size={17} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2 grid grid-cols-1 min-[360px]:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <h3 className="text-xs font-mono text-[#F0EED9] uppercase tracking-widest mb-3">
                Navigation
              </h3>
              <ul className="space-y-1">
                {col1.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="min-h-[44px] inline-flex items-center text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-mono text-[#F0EED9] uppercase tracking-widest mb-3 hidden min-[360px]:block">
                &nbsp;
              </h3>
              <ul className="space-y-1 mt-0">
                {col2.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="min-h-[44px] inline-flex items-center text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[#AAB7A6]/20 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#AAB7A6]">
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-[#AAB7A6]">
            <span className="text-[#F0EED9]">$</span> built with{" "}
            <span className="text-[#F0EED9]">Next.js</span> &amp;{" "}
            <span className="text-[#F0EED9]">TypeScript</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
