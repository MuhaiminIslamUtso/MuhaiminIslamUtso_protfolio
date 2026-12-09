import type { Metadata } from "next";
import MainLayout from "@/app/components/layout/MainLayout";
import { profile } from "@/app/data/profile";
import { BookOpen, Code2, Target, Lightbulb, Languages } from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";
import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";
import LiquidGlassButton from "@/app/components/common/LiquidGlassButton";
import ScrollReveal from "@/app/components/common/ScrollReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Muhaimin Islam Utso – his journey, interests, and goals as a Full-Stack Developer and AIUB CSE student.",
};

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Page header */}
        <ScrollReveal className="mb-10 sm:mb-12">
          <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
            <span aria-hidden="true">{"// "}</span>about me
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Hi, I&apos;m{" "}
            <span className="text-[#AAB7A6]">Muhaimin Islam Utso</span>
          </h1>
          <p className="text-[#AAB7A6] text-base sm:text-xl leading-relaxed">
            {profile.identity} · {profile.location}
          </p>
        </ScrollReveal>

        {/* Bio */}
        <ScrollReveal className="mb-12" delay={60}>
          <section aria-labelledby="introduction-heading">
            <LiquidGlassSurface interactive={false} className="rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#102330]/85 border border-[#AAB7A6]/20 flex items-center justify-center">
                  <BookOpen size={16} className="text-[#F0EED9]" />
                </div>
                <h2 id="introduction-heading" className="text-lg font-semibold text-[#F0EED9]">
                  Introduction
                </h2>
              </div>
              <div className="prose prose-invert max-w-none">
                {profile.longBio.split("\n\n").map((para, i) => (
                  <p key={i} className="text-[#AAB7A6] leading-relaxed mb-4 last:mb-0">
                    {para}
                  </p>
                ))}
              </div>
            </LiquidGlassSurface>
          </section>
        </ScrollReveal>

        {/* Interests */}
        <ScrollReveal className="mb-12">
          <section aria-labelledby="interests-heading">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center">
                <Lightbulb size={16} className="text-[#F0EED9]" />
              </div>
              <h2 id="interests-heading" className="text-xl font-semibold text-[#F0EED9]">
                Development Interests
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.interests.map((interest) => (
                <LiquidGlassSurface
                  key={interest}
                  className="flex items-center gap-3 p-4 rounded-xl"
                >
                  <span className="text-[#F0EED9]" aria-hidden="true">→</span>
                  <span className="text-[#F0EED9] text-sm">{interest}</span>
                </LiquidGlassSurface>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Currently learning */}
        <ScrollReveal className="mb-12">
          <section aria-labelledby="learning-heading">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center">
                <Code2 size={16} className="text-[#F0EED9]" />
              </div>
              <h2 id="learning-heading" className="text-xl font-semibold text-[#F0EED9]">
                Current Focus &amp; Learning
              </h2>
            </div>
            <LiquidGlassSurface interactive={false} className="rounded-2xl p-6">
              <ul className="space-y-3">
                {profile.currentlyLearning.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#F0EED9] flex-shrink-0" aria-hidden="true" />
                    <span className="text-[#AAB7A6] text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </LiquidGlassSurface>
          </section>
        </ScrollReveal>

        {/* Languages */}
        <ScrollReveal className="mb-12">
          <section aria-labelledby="languages-heading">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center">
                <Languages size={16} className="text-[#F0EED9]" />
              </div>
              <h2 id="languages-heading" className="text-xl font-semibold text-[#F0EED9]">
                Languages
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.languages.map((lang) => (
                <LiquidGlassSurface
                  key={lang.name}
                  className="flex items-center justify-between p-4 rounded-xl"
                >
                  <span className="text-sm font-semibold text-[#F0EED9]">{lang.name}</span>
                  <span className="font-mono text-xs text-[#AAB7A6]">{lang.proficiency}</span>
                </LiquidGlassSurface>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Goals */}
        <ScrollReveal>
          <section aria-labelledby="goals-heading">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center">
                <Target size={16} className="text-[#F0EED9]" />
              </div>
              <h2 id="goals-heading" className="text-xl font-semibold text-[#F0EED9]">
                Personal Development Goals
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.goals.map((goal, i) => (
                <LiquidGlassSurface
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl"
                >
                  <span className="font-mono text-[#F0EED9] text-xs mt-0.5 flex-shrink-0">
                    0{i + 1}
                  </span>
                  <span className="text-[#AAB7A6] text-sm leading-relaxed">{goal}</span>
                </LiquidGlassSurface>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Connect Channels */}
        <ScrollReveal className="mt-12">
          <section aria-labelledby="connect-heading">
            <LiquidGlassSurface
              interactive={false}
              className="rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div>
                <h2 id="connect-heading" className="text-lg font-semibold text-[#F0EED9] mb-1">
                  Let&apos;s Connect
                </h2>
                <p className="text-sm text-[#AAB7A6]">
                  Find me across my active developer and professional profiles.
                </p>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <LiquidGlassButton href={profile.github} external variant="glass" size="md" ariaLabel="GitHub Profile">
                  <Github size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>GitHub</span>
                </LiquidGlassButton>
                <LiquidGlassButton href={profile.linkedin} external variant="glass" size="md" ariaLabel="LinkedIn Profile">
                  <Linkedin size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>LinkedIn</span>
                </LiquidGlassButton>
                <LiquidGlassButton href={profile.facebook} external variant="glass" size="md" ariaLabel="Facebook Profile">
                  <Facebook size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>Facebook</span>
                </LiquidGlassButton>
              </div>
            </LiquidGlassSurface>
          </section>
        </ScrollReveal>
      </div>
    </MainLayout>
  );
}
