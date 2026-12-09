import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/app/data/projects";
import ProjectCard from "@/app/components/common/ProjectCard";
import ScrollReveal from "@/app/components/common/ScrollReveal";

export default function FeaturedProjects() {
  return (
    <section className="py-14 sm:py-20 bg-[#091722]" aria-labelledby="featured-projects-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
              <span aria-hidden="true">{"// "}</span>featured projects
            </p>
            <h2
              id="featured-projects-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F0EED9]"
            >
              What I&apos;ve Built
            </h2>
          </div>
          <Link
            href="/projects"
            className="group min-h-[44px] inline-flex items-center gap-2 text-sm text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg flex-shrink-0"
          >
            View All Projects
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        {/* Staggered Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 90} className="h-full min-w-0">
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
