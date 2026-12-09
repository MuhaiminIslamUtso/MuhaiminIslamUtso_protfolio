import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import MainLayout from "@/app/components/layout/MainLayout";
import ProjectCard from "@/app/components/common/ProjectCard";
import { getProjectBySlug, getRelatedProjects, projects } from "@/app/data/projects";
import { ArrowLeft, ExternalLink, Code2, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { Github } from "@/app/components/common/Icons";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Projects`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailsPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug);

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Back Link */}
        <Link
          href="/projects"
          className="min-h-[44px] inline-flex items-center gap-2 text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg"
        >
          <ArrowLeft size={16} />
          Back to all projects
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs uppercase px-2.5 py-1 rounded-md border border-[#AAB7A6]/35 text-[#F0EED9] bg-[#102330]">
              {project.status === "academic"
                ? "Academic Project"
                : project.status === "in-development"
                ? "In Development"
                : "Completed"}
            </span>
            <span className="text-xs font-mono text-[#AAB7A6] bg-[#142A38] border border-[#AAB7A6]/20 px-2.5 py-1 rounded">
              {project.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F0EED9] mb-4">
            {project.title}
          </h1>

          <p className="text-[#AAB7A6] text-lg sm:text-xl leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {/* Action Links & Tech Stack Bar */}
        <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono text-[#F0EED9] bg-[#102330] border border-[#AAB7A6]/20 px-3 py-1 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] active:scale-[0.98] transition-all text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
              >
                <Github size={16} />
                View Repository
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-transparent text-[#F0EED9] border border-[#AAB7A6]/40 rounded-xl hover:bg-[#102330] active:bg-[#102330] active:scale-[0.98] transition-all text-sm font-medium"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-10 mb-16">
          {/* Overview */}
          <section className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#F0EED9] mb-4 flex items-center gap-2.5">
              <Code2 size={20} className="text-[#F0EED9]" />
              Project Overview &amp; Context
            </h2>
            <p className="text-[#AAB7A6] leading-relaxed text-base">
              {project.description}
            </p>
          </section>

          {/* Features */}
          <section className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#F0EED9] mb-6 flex items-center gap-2.5">
              <CheckCircle2 size={20} className="text-[#F0EED9]" />
              Core Functionality &amp; Implemented Features
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-[#102330] border border-[#AAB7A6]/20 rounded-lg"
                >
                  <span className="text-[#F0EED9] text-sm mt-0.5" aria-hidden="true">✔</span>
                  <span className="text-sm text-[#F0EED9] leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Challenges & Learning */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.challenges && project.challenges.length > 0 && (
              <section className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 sm:p-8 flex flex-col">
                <h2 className="text-lg font-bold text-[#F0EED9] mb-4 flex items-center gap-2.5">
                  <AlertCircle size={18} className="text-[#AAB7A6]" />
                  Engineering Challenges
                </h2>
                <ul className="space-y-3 flex-1">
                  {project.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#AAB7A6]">
                      <span className="text-[#F0EED9] text-xs mt-1" aria-hidden="true">▹</span>
                      <span className="leading-relaxed">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.learningOutcomes && project.learningOutcomes.length > 0 && (
              <section className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 sm:p-8 flex flex-col">
                <h2 className="text-lg font-bold text-[#F0EED9] mb-4 flex items-center gap-2.5">
                  <Sparkles size={18} className="text-[#AAB7A6]" />
                  Key Learning Outcomes
                </h2>
                <ul className="space-y-3 flex-1">
                  {project.learningOutcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#AAB7A6]">
                      <span className="text-[#F0EED9] text-xs mt-1" aria-hidden="true">▹</span>
                      <span className="leading-relaxed">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="pt-10 border-t border-[#AAB7A6]/20">
            <h2 className="text-xl font-bold text-[#F0EED9] mb-6">
              Other Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <ProjectCard key={rel.id} project={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
