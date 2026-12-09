import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/app/data/profile";
import ScrollReveal from "@/app/components/common/ScrollReveal";
import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";

export default function AboutPreview() {
  return (
    <section className="py-14 sm:py-20 bg-[#102330]" aria-labelledby="about-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text */}
          <ScrollReveal className="min-w-0">
            <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
              <span aria-hidden="true">{"// "}</span>about me
            </p>
            <h2
              id="about-preview-heading"
              className="text-2xl sm:text-4xl font-bold text-[#F0EED9] mb-4"
            >
              Who is UTSO?
            </h2>
            <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed mb-6">
              {profile.objective}
            </p>
            <Link
              href="/about"
              className="group min-h-[44px] inline-flex items-center gap-2 text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg"
            >
              Read More About Me
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>

          {/* Staggered Liquid Glass Stats/Highlights */}
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 sm:gap-4 min-w-0">
            {[
              { label: "Projects Built", value: "3+", sub: "Web, Enterprise & Mobile" },
              { label: "Core Stack", value: "Full-Stack", sub: "Next.js, Node.js & .NET" },
              { label: "University", value: "AIUB", sub: "CSE (2022 – Expected 2027)" },
              { label: "Certified", value: "Cisco", sub: "IT Essentials" },
            ].map((stat, idx) => (
              <ScrollReveal key={stat.label} delay={idx * 75} className="min-w-0">
                <LiquidGlassSurface className="rounded-2xl p-4 sm:p-5 h-full min-w-0">
                  <p className="text-lg sm:text-2xl font-bold text-[#F0EED9] mb-1 truncate">{stat.value}</p>
                  <p className="text-xs sm:text-sm font-medium text-[#F0EED9]/90 mb-0.5">{stat.label}</p>
                  <p className="text-[11px] sm:text-xs text-[#AAB7A6] leading-snug">{stat.sub}</p>
                </LiquidGlassSurface>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
