"use client";

import { useState, useMemo } from "react";
import MainLayout from "@/app/components/layout/MainLayout";
import ProjectCard from "@/app/components/common/ProjectCard";
import { projects } from "@/app/data/projects";
import { Search, Filter, RotateCcw } from "lucide-react";

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");

  const allTechnologies = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesTech =
        selectedTech === "ALL" || project.technologies.includes(selectedTech);

      const matchesStatus =
        selectedStatus === "ALL" || project.status === selectedStatus;

      return matchesSearch && matchesTech && matchesStatus;
    });
  }, [searchQuery, selectedTech, selectedStatus]);

  const hasActiveFilters =
    searchQuery !== "" || selectedTech !== "ALL" || selectedStatus !== "ALL";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedTech("ALL");
    setSelectedStatus("ALL");
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Page header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
            <span aria-hidden="true">{"// "}</span>projects
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Projects &amp; Work
          </h1>
          <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed max-w-2xl">
            Featured full-stack systems, software engineering applications, and
            ongoing mobile development projects.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-4 sm:p-6 mb-8 sm:mb-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#AAB7A6]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or technologies..."
                className="w-full min-h-[44px] bg-[#102330] border border-[#AAB7A6]/20 rounded-lg pl-10 pr-4 py-2.5 text-base sm:text-sm text-[#F0EED9] placeholder-[#AAB7A6]/60 focus:outline-none focus:border-[#F0EED9] transition-colors"
                aria-label="Search projects by name or technology"
              />
            </div>

            {/* Filter by Technology */}
            <div className="relative">
              <select
                value={selectedTech}
                onChange={(e) => setSelectedTech(e.target.value)}
                className="w-full min-h-[44px] bg-[#102330] border border-[#AAB7A6]/20 rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#F0EED9] focus:outline-none focus:border-[#F0EED9] transition-colors appearance-none cursor-pointer"
                aria-label="Filter by technology"
              >
                <option value="ALL">All Technologies</option>
                {allTechnologies.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
              <Filter
                size={14}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#AAB7A6] pointer-events-none"
              />
            </div>

            {/* Filter by Status */}
            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full min-h-[44px] bg-[#102330] border border-[#AAB7A6]/20 rounded-lg px-4 py-2.5 text-base sm:text-sm text-[#F0EED9] focus:outline-none focus:border-[#F0EED9] transition-colors appearance-none cursor-pointer"
                aria-label="Filter by status"
              >
                <option value="ALL">All Project Statuses</option>
                <option value="academic">Academic Projects</option>
                <option value="in-development">In Development</option>
                <option value="completed">Completed</option>
              </select>
              <Filter
                size={14}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#AAB7A6] pointer-events-none"
              />
            </div>
          </div>

          {/* Active filter count & Reset */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#AAB7A6]/20">
              <span className="text-xs font-mono text-[#AAB7A6]">
                Showing {filteredProjects.length} of {projects.length} projects
              </span>
              <button
                onClick={handleResetFilters}
                className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-mono text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] active:scale-[0.98] transition-all rounded-lg"
              >
                <RotateCcw size={12} />
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Projects Grid or Empty State */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-8">
            <p className="text-lg font-semibold text-[#F0EED9] mb-2">
              No matching projects found
            </p>
            <p className="text-sm text-[#AAB7A6] max-w-md mb-6">
              We couldn&apos;t find any projects matching your current search query or
              filters. Try adjusting your filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] active:scale-[0.98] transition-all text-sm font-semibold"
            >
              <RotateCcw size={14} />
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
