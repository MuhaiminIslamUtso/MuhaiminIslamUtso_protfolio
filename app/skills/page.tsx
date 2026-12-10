import type { Metadata } from "next";
import MainLayout from "@/app/components/layout/MainLayout";
import { skillCategories } from "@/app/data/skills";
import SkillCard from "@/app/components/common/SkillCard";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technologies and tools Muhaimin Islam Utso works with, organized by category.",
};

export default function SkillsPage() {
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Page header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
            <span aria-hidden="true">{"// "}</span>technical skills
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Technologies I Work With
          </h1>
          <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed max-w-2xl">
            Languages, frameworks, databases, and engineering tools used across my
            full-stack web, enterprise, and mobile projects.
          </p>
        </div>

        {/* Note */}
        <div className="mb-10 p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded-lg">
          <p className="font-mono text-xs text-[#F0EED9]">
            <span aria-hidden="true">$ </span>
            Skills listed reflect genuine hands-on implementation across projects and coursework.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {skillCategories.map((category) => (
            <section key={category.id} aria-labelledby={`cat-${category.id}`}>
              <h2
                id={`cat-${category.id}`}
                className="text-xl font-semibold text-[#F0EED9] mb-1"
              >
                {category.label}
              </h2>
              <div className="w-16 h-px bg-[#AAB7A6]/50 mb-5" aria-hidden="true" />
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} name={skill.name} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
