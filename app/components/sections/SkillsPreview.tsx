import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { skillCategories } from "@/app/data/skills";
import SkillCard from "@/app/components/common/SkillCard";
import ScrollReveal from "@/app/components/common/ScrollReveal";

export default function SkillsPreview() {
  const previewCategories = skillCategories.slice(0, 3);

  return (
    <section className="py-14 sm:py-20 bg-[#102330]" aria-labelledby="skills-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
              <span aria-hidden="true">{"// "}</span>skills
            </p>
            <h2
              id="skills-preview-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F0EED9]"
            >
              Technologies I Work With
            </h2>
          </div>
          <Link
            href="/skills"
            className="group min-h-[44px] inline-flex items-center gap-2 text-sm text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg flex-shrink-0"
          >
            View All Skills
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        {/* Categories */}
        <div className="space-y-8">
          {previewCategories.map((category, catIdx) => (
            <ScrollReveal key={category.id} delay={catIdx * 80}>
              <h3 className="text-sm font-mono text-[#AAB7A6] uppercase tracking-wider mb-4">
                {category.label}
              </h3>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} name={skill.name} />
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
