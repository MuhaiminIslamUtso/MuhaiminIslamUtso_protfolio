import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Github } from "@/app/components/common/Icons";
import type { Project } from "@/app/data/projects";

interface ProjectCardProps {
  project: Project;
}

const statusConfig = {
  completed: { label: "Completed", color: "text-[#091722] bg-[#F0EED9] border-[#F0EED9]" },
  academic: { label: "Academic", color: "text-[#F0EED9] bg-[#102330] border-[#AAB7A6]/35" },
  "in-development": { label: "In Development", color: "text-[#AAB7A6] bg-[#102330] border-[#AAB7A6]/35" },
  concept: { label: "Concept", color: "text-[#AAB7A6] bg-[#102330] border-[#AAB7A6]/25" },
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const status = statusConfig[project.status];

  return (
    <article className="group relative flex flex-col h-full bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 transition-all duration-300 hover:border-[#F0EED9]/45 hover:-translate-y-0.5">
      {/* Status badge */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <span
          className={`inline-flex items-center text-xs font-mono px-2.5 py-1 rounded-md border ${status.color}`}
        >
          {status.label}
        </span>
        <span className="text-xs text-[#AAB7A6] font-mono bg-[#102330] border border-[#AAB7A6]/20 px-2 py-1 rounded">
          {project.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-[#F0EED9] mb-2 group-hover:text-[#F0EED9] transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-[#AAB7A6] leading-relaxed mb-4 flex-1">
        {project.shortDescription}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="text-xs font-mono text-[#F0EED9] bg-[#102330] border border-[#AAB7A6]/20 px-2 py-0.5 rounded"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 5 && (
          <span className="text-xs text-[#AAB7A6] px-2 py-0.5">
            +{project.technologies.length - 5} more
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-[#AAB7A6]/20">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F0EED9] hover:text-[#AAB7A6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded"
        >
          View Details
          <ArrowRight size={14} />
        </Link>

        {project.repositoryUrl && (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-[#AAB7A6] hover:text-[#F0EED9] transition-colors ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={15} />
            <span className="sr-only">GitHub</span>
          </a>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-[#AAB7A6] hover:text-[#F0EED9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded"
            aria-label={`View ${project.title} live demo`}
          >
            <ExternalLink size={15} />
            <span className="sr-only">Live Demo</span>
          </a>
        )}
      </div>
    </article>
  );
}
