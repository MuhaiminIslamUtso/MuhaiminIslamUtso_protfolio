import type { Metadata } from "next";
import MainLayout from "@/app/components/layout/MainLayout";
import { profile } from "@/app/data/profile";
import { BookOpen, Code2, Target, Lightbulb, Languages } from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";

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
        <div className="mb-10 sm:mb-12">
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
        </div>

        {/* Bio */}
        <section className="mb-12" aria-labelledby="introduction-heading">
          <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center">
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
          </div>
        </section>

        {/* Interests */}
        <section className="mb-12" aria-labelledby="interests-heading">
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
              <div
                key={interest}
                className="flex items-center gap-3 p-4 bg-[#142A38] border border-[#AAB7A6]/20 rounded-lg"
              >
                <span className="text-[#F0EED9]" aria-hidden="true">→</span>
                <span className="text-[#F0EED9] text-sm">{interest}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Currently learning */}
        <section className="mb-12" aria-labelledby="learning-heading">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center">
              <Code2 size={16} className="text-[#F0EED9]" />
            </div>
            <h2 id="learning-heading" className="text-xl font-semibold text-[#F0EED9]">
              Current Focus &amp; Learning
            </h2>
          </div>
          <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6">
            <ul className="space-y-3">
              {profile.currentlyLearning.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#F0EED9] flex-shrink-0" aria-hidden="true" />
                  <span className="text-[#AAB7A6] text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Languages */}
        <section className="mb-12" aria-labelledby="languages-heading">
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
              <div
                key={lang.name}
                className="flex items-center justify-between p-4 bg-[#142A38] border border-[#AAB7A6]/20 rounded-lg"
              >
                <span className="text-sm font-semibold text-[#F0EED9]">{lang.name}</span>
                <span className="font-mono text-xs text-[#AAB7A6]">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Goals */}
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
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-[#142A38] border border-[#AAB7A6]/20 rounded-lg"
              >
                <span className="font-mono text-[#F0EED9] text-xs mt-0.5 flex-shrink-0">
                  0{i + 1}
                </span>
                <span className="text-[#AAB7A6] text-sm leading-relaxed">{goal}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Connect Channels */}
        <section className="mt-12" aria-labelledby="connect-heading">
          <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 id="connect-heading" className="text-lg font-semibold text-[#F0EED9] mb-1">
                Let&apos;s Connect
              </h2>
              <p className="text-sm text-[#AAB7A6]">
                Find me across my active developer and professional profiles.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#102330] border border-[#AAB7A6]/20 hover:border-[#F0EED9]/50 rounded-lg text-sm text-[#F0EED9] hover:text-[#AAB7A6] transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#102330] border border-[#AAB7A6]/20 hover:border-[#F0EED9]/50 rounded-lg text-sm text-[#F0EED9] hover:text-[#AAB7A6] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#102330] border border-[#AAB7A6]/20 hover:border-[#F0EED9]/50 rounded-lg text-sm text-[#F0EED9] hover:text-[#AAB7A6] transition-colors"
                aria-label="Facebook Profile"
              >
                <Facebook size={16} />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
