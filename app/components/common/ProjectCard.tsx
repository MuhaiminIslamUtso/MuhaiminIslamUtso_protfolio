"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Github } from "@/app/components/common/Icons";
import type { Project } from "@/app/data/projects";

interface ProjectCardProps {
  project: Project;
}

const statusConfig = {
  completed: { label: "Completed", color: "text-[#091722] bg-[#F0EED9] border-[#F0EED9]" },
  academic: { label: "Academic", color: "text-[#F0EED9] bg-[#102330]/80 border-[#AAB7A6]/35" },
  "in-development": { label: "In Development", color: "text-[#AAB7A6] bg-[#102330]/80 border-[#AAB7A6]/35" },
  concept: { label: "Concept", color: "text-[#AAB7A6] bg-[#102330]/80 border-[#AAB7A6]/25" },
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const status = statusConfig[project.status];
  const cardRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Update cursor spotlight CSS variables via requestAnimationFrame (zero React re-renders)
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    coordsRef.current.x = e.clientX - rect.left;
    coordsRef.current.y = e.clientY - rect.top;

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(() => {
        if (cardRef.current) {
          cardRef.current.style.setProperty("--spotlight-x", `${coordsRef.current.x}px`);
          cardRef.current.style.setProperty("--spotlight-y", `${coordsRef.current.y}px`);
        }
        rafRef.current = null;
      });
    }
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className="project-card-glass group flex flex-col h-full rounded-2xl p-5 sm:p-6 min-w-0 focus-within:ring-2 focus-within:ring-[#F0EED9]/60"
    >
      {/* Status badge */}
      <div className="flex items-start justify-between gap-2 mb-4 flex-wrap">
        <span
          className={`inline-flex items-center text-xs font-mono px-2.5 py-1 rounded-lg border ${status.color}`}
        >
          {status.label}
        </span>
        <span className="text-xs text-[#AAB7A6] font-mono bg-[#102330]/80 border border-[#AAB7A6]/20 px-2 py-1 rounded-lg">
          {project.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-[#F0EED9] mb-2 transition-colors">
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
            className="text-xs font-mono text-[#F0EED9] bg-[#102330]/85 border border-[#AAB7A6]/20 px-2 py-0.5 rounded-md transition-colors group-hover:border-[#AAB7A6]/35"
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
      <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-[#AAB7A6]/20">
        <Link
          href={`/projects/${project.slug}`}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-2 -ml-2 text-sm font-medium text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg"
        >
          View Details
          <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>

        {project.repositoryUrl && (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#102330]/80 active:text-[#F0EED9] active:bg-[#102330]/80 transition-all ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={16} />
            <span className="sr-only">GitHub</span>
          </a>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#102330]/80 active:text-[#F0EED9] active:bg-[#102330]/80 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
            aria-label={`View ${project.title} live demo`}
          >
            <ExternalLink size={16} />
            <span className="sr-only">Live Demo</span>
          </a>
        )}
      </div>
    </article>
  );
}
