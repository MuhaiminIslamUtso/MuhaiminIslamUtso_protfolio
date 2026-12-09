import type { Metadata } from "next";
import MainLayout from "@/app/components/layout/MainLayout";
import { Code2, BookOpen, Layers, Tag } from "lucide-react";
import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";
import ScrollReveal from "@/app/components/common/ScrollReveal";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Learning journey and practical development experience of Muhaimin Islam Utso.",
};

const experiences = [
  {
    icon: Code2,
    title: "SportSphere (Sports Management System)",
    type: "Academic Project",
    period: "Academic",
    description:
      "Engineered an institutional sports management system using C#, ASP.NET Core (.NET), Microsoft SQL Server, and JavaScript, automating tournament scheduling, team registration, and player profile verification.",
    highlights: [
      "Normalized relational database schemas with stored procedures & ACID transactions",
      "Prevented slot-booking conflicts and data redundancy in MS SQL Server",
      "Role-specific interfaces for university athletes, coaches, and sports administrators",
      "Automated equipment inventory and issuance auditing",
    ],
  },
  {
    icon: Layers,
    title: "MediCore (Hospital Management System)",
    type: "Academic Project",
    period: "Academic",
    description:
      "Developed a modular healthcare management application with C#, ASP.NET Core (.NET), Microsoft SQL Server, and JavaScript handling doctor-patient appointment scheduling, inpatient bed allocation, and automated billing.",
    highlights: [
      "Secure RESTful API endpoints fortified with JWT authentication",
      "Request validation middleware and encrypted password hashing",
      "Database indexation on electronic medical records (EMR) for fast lookups",
      "Automated patient billing generation and inpatient ward management",
    ],
  },
  {
    icon: Tag,
    title: "CampusRide – Mobile App Development",
    type: "Personal / In Development",
    period: "Current",
    description:
      "Developing a university-focused ride-sharing mobile application using React Native with Expo and a NestJS backend. Applying full-stack mobile development from architecture to implementation.",
    highlights: [
      "React Native and Expo mobile application development",
      "TypeScript across both frontend and backend",
      "NestJS backend API architecture",
      "Mobile UX design and component structure",
    ],
  },
  {
    icon: BookOpen,
    title: "Full-Stack Web Engineering & Continuous Learning",
    type: "Self-Directed",
    period: "Ongoing",
    description:
      "Building production-grade web applications using Next.js (App Router), React, TypeScript, Node.js, Express.js, PostgreSQL, and relational databases while strengthening engineering practices.",
    highlights: [
      "Modern React and Next.js App Router applications with Tailwind CSS",
      "RESTful API engineering with Node.js, Express.js, NestJS, and ASP.NET Core",
      "Database engineering across PostgreSQL, MS SQL Server, and MySQL",
      "Version control and deployment workflows using Git, GitHub, and Vercel",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Page header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
            <span aria-hidden="true">{"// "}</span>experience
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Learning Journey &amp; Practical Development
          </h1>
          <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed">
            My development experience through academic projects, technical engineering,
            and hands-on full-stack development.
          </p>
        </div>

        {/* Note */}
        <div className="mb-10 p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded-lg">
          <p className="font-mono text-xs text-[#F0EED9]">
            <span aria-hidden="true">$ </span>
            Actively seeking full-stack software engineering internships and junior developer roles.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6" role="list" aria-label="Experience timeline">
          {/* Vertical line */}
          <div
            className="absolute left-2.5 sm:left-6 top-0 bottom-0 w-px bg-[#AAB7A6]/25"
            aria-hidden="true"
          />

          {experiences.map((exp, i) => {
            const Icon = exp.icon;
            return (
              <ScrollReveal key={i} delay={i * 75}>
                <article className="relative pl-8 sm:pl-16 min-w-0" role="listitem">
                  {/* Dot */}
                  <div
                    className="absolute left-0.5 sm:left-4 top-5 w-4 h-4 rounded-full bg-[#F0EED9] border-2 border-[#091722] z-10"
                    aria-hidden="true"
                  />

                  <LiquidGlassSurface className="rounded-2xl p-4 sm:p-6">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center flex-shrink-0">
                        <Icon size={16} className="text-[#F0EED9]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h2 className="text-base font-semibold text-[#F0EED9]">
                            {exp.title}
                          </h2>
                          <span className="font-mono text-xs text-[#F0EED9] bg-[#102330] border border-[#AAB7A6]/20 px-2 py-0.5 rounded">
                            {exp.type}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-[#AAB7A6]">{exp.period}</p>
                      </div>
                    </div>

                    <p className="text-sm text-[#AAB7A6] leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <ul className="space-y-1.5">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-[#AAB7A6]">
                          <span className="text-[#F0EED9] text-xs" aria-hidden="true">▹</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </LiquidGlassSurface>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}
