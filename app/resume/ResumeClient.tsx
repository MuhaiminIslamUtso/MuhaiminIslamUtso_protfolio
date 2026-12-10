"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Download,
  ArrowLeft,
  ExternalLink,
  Mail,
  Terminal,
  Copy,
  Check,
  Code2,
  GraduationCap,
  FolderGit2,
  Award,
  Printer,
  Phone,
  MapPin,
} from "lucide-react";
import { Github, Linkedin, Facebook } from "@/app/components/common/Icons";
import BrandLogo from "@/app/components/common/BrandLogo";
import { profile } from "@/app/data/profile";
import { certifications } from "@/app/data/certifications";
import { projects } from "@/app/data/projects";

const RESUME_PATH = "/resume/Muhaimin-Islam-Utso-CV.pdf";

type ViewMode = "formatted" | "terminal";
type ActiveTab = "manifest" | "skills" | "projects" | "certs";

export default function ResumeClient() {
  const [exists, setExists] = useState<boolean | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("formatted");
  const [activeTab, setActiveTab] = useState<ActiveTab>("manifest");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(RESUME_PATH, { method: "HEAD" })
      .then((res) => setExists(res.ok))
      .catch(() => setExists(false));
  }, []);

  const handleCopyProfile = async () => {
    const textToCopy = `Name: ${profile.fullName}
Title: ${profile.roleTitle}
Location: ${profile.location}
Phone: ${profile.phone}
Email: ${profile.email}
Education: B.Sc. in CSE (${profile.educationPeriod}) — ${profile.university}
Certification: Cisco Networking Academy Certification (IT Essentials)
GitHub: ${profile.github}
LinkedIn: ${profile.linkedin}
Facebook: ${profile.facebook}
Skills: Next.js, React, Node.js, TypeScript, Express.js, NestJS, C# / ASP.NET Core (.NET), PostgreSQL, MS SQL Server, MySQL, JWT`;

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback if clipboard API is restricted
    }
  };

  const ciscoCert = certifications[0];
  const featuredResumeProjects = projects.slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page header */}
      <div className="mb-8 no-print">
        <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
          <span aria-hidden="true">{"// "}</span>curriculum-vitae
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
          My Resume / CV
        </h1>
        <p className="text-[#AAB7A6] text-base sm:text-lg">
          Updated profile, technical skills, featured projects, education, and verified credentials.
        </p>
      </div>

      {/* Back link & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 no-print">
        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center gap-2 text-sm text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg"
        >
          <ArrowLeft size={15} />
          Back to Home
        </Link>

        <div className="inline-flex rounded-lg bg-[#102330] border border-[#AAB7A6]/20 p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setViewMode("formatted")}
            className={`min-h-[44px] px-3.5 py-2 rounded-md transition-colors ${
              viewMode === "formatted"
                ? "bg-[#F0EED9] text-[#091722] font-semibold"
                : "text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9]"
            }`}
          >
            CV View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("terminal")}
            className={`min-h-[44px] px-3.5 py-2 rounded-md transition-colors ${
              viewMode === "terminal"
                ? "bg-[#F0EED9] text-[#091722] font-semibold"
                : "text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9]"
            }`}
          >
            Terminal View
          </button>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-4 sm:p-8 mb-8 min-w-0">
        {/* Candidate Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#AAB7A6]/20">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-xl bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center flex-shrink-0 no-print">
              <BrandLogo variant="mark" size="md" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold text-[#F0EED9]">
                  {profile.fullName}
                </h2>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#F0EED9] text-[#091722] font-semibold">
                  {profile.roleTitle}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#AAB7A6] mt-1.5 font-mono">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} className="text-[#F0EED9]" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone size={12} className="text-[#F0EED9]" />
                  {profile.phone}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail size={12} className="text-[#F0EED9]" />
                  {profile.email}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 no-print">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[#102330] text-[#F0EED9] border border-[#AAB7A6]/25">
              <span className="w-2 h-2 rounded-full bg-[#F0EED9]" />
              {profile.roleTitle} · {profile.location}
            </span>
          </div>
        </div>

        {/* Action Bar */}
        <div className="p-5 bg-[#102330] border border-[#AAB7A6]/20 rounded-xl mb-6 no-print">
          <div className="flex items-start justify-between gap-4 flex-col md:flex-row md:items-center">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#F0EED9] text-[#091722] font-semibold">
                  Updated Resume
                </span>
                <span className="text-xs text-[#AAB7A6] font-mono">
                  status: 200 · synced
                </span>
              </div>
              <p className="text-xs text-[#AAB7A6] leading-relaxed">
                {exists === true
                  ? "Compiled PDF version is available to view or download directly."
                  : "Print or save a copy of this structured resume, copy quick summary info, or request a tailored copy."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {exists === true && (
                <>
                  <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] transition-colors font-semibold text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
                    aria-label="Open resume PDF in new tab"
                  >
                    <ExternalLink size={14} />
                    Open PDF
                  </a>
                  <a
                    href={RESUME_PATH}
                    download="Muhaimin-Islam-Utso-CV.pdf"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-transparent text-[#F0EED9] border border-[#AAB7A6]/40 rounded-xl hover:bg-[#142A38] active:bg-[#142A38] transition-colors font-medium text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
                    aria-label="Download resume PDF"
                  >
                    <Download size={14} />
                    Download PDF
                  </a>
                </>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="liquid-btn min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#E2DFC8] active:bg-[#E2DFC8] transition-colors font-semibold text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
              >
                <Printer size={14} />
                Print / Save PDF
              </button>
              <Link
                href="/contact"
                className="liquid-btn min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#142A38]/60 text-[#F0EED9] border border-[#AAB7A6]/35 rounded-xl hover:border-[#F0EED9] active:border-[#F0EED9] transition-colors font-medium text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
              >
                <Mail size={14} />
                Contact
              </Link>
              <button
                onClick={handleCopyProfile}
                type="button"
                className="liquid-btn min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 bg-[#091722]/80 text-[#F0EED9] border border-[#AAB7A6]/25 hover:border-[#F0EED9]/50 active:border-[#F0EED9]/50 rounded-xl transition-colors font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
                title="Copy profile summary to clipboard"
                aria-label="Copy profile summary"
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Info</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* View 1: Formatted CV Document */}
        {viewMode === "formatted" && (
          <div className="space-y-8 text-sm">
            {/* Professional Objective */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EED9] border-b border-[#AAB7A6]/20 pb-2 mb-3">
                Professional Objective
              </h3>
              <p className="text-[#AAB7A6] leading-relaxed">
                {profile.objective}
              </p>
            </section>

            {/* Technical Skills */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EED9] border-b border-[#AAB7A6]/20 pb-2 mb-3">
                Technical Skills
              </h3>
              <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm">
                <p className="text-[#AAB7A6]">
                  <span className="font-semibold text-[#F0EED9]">Programming Languages: </span>
                  JavaScript (ES6+), TypeScript, C#, C++, SQL, HTML5, CSS3
                </p>
                <p className="text-[#AAB7A6]">
                  <span className="font-semibold text-[#F0EED9]">Frontend Technologies: </span>
                  Next.js (App Router), React.js, React Native (Expo), Tailwind CSS
                </p>
                <p className="text-[#AAB7A6]">
                  <span className="font-semibold text-[#F0EED9]">Backend &amp; Frameworks: </span>
                  Node.js, Express.js, NestJS, ASP.NET Core (.NET), RESTful APIs
                </p>
                <p className="text-[#AAB7A6]">
                  <span className="font-semibold text-[#F0EED9]">Databases &amp; ORM: </span>
                  PostgreSQL, Microsoft SQL Server, MySQL
                </p>
                <p className="text-[#AAB7A6]">
                  <span className="font-semibold text-[#F0EED9]">Auth &amp; Integrations: </span>
                  JWT (JSON Web Tokens)
                </p>
                <p className="text-[#AAB7A6]">
                  <span className="font-semibold text-[#F0EED9]">Tools &amp; Platforms: </span>
                  Git, GitHub, Postman, Vercel, npm, VS Code
                </p>
              </div>
            </section>

            {/* Featured Projects */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EED9] border-b border-[#AAB7A6]/20 pb-2 mb-4">
                Featured Projects
              </h3>
              <div className="space-y-5">
                {featuredResumeProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded-xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="font-semibold text-[#F0EED9] text-base">
                        {proj.title}
                      </h4>
                      {proj.repositoryUrl && (
                        <a
                          href={proj.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1 px-2 -mr-2 font-mono text-xs text-[#F0EED9] hover:underline no-print"
                        >
                          [GitHub]
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                    <p className="font-mono text-xs text-[#AAB7A6] mb-3">
                      Tech Stack: {proj.technologies.slice(0, 4).join(", ")}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#AAB7A6]">
                      {proj.features.slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#F0EED9] mt-0.5" aria-hidden="true">•</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EED9] border-b border-[#AAB7A6]/20 pb-2 mb-3">
                Education
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-[#F0EED9]">
                      Bachelor of Science in Computer Science and Engineering (CSE)
                    </p>
                    <span className="font-mono text-xs text-[#AAB7A6]">
                      {profile.educationPeriod}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#AAB7A6]">
                    {profile.university} — {profile.location}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#AAB7A6]/20 text-xs text-[#AAB7A6]">
                  <p>
                    <span className="text-[#F0EED9] font-medium">HSC (Science):</span> Khulna Model School and College
                  </p>
                  <p>
                    <span className="text-[#F0EED9] font-medium">SSC (Science):</span> Khulna Zilla School
                  </p>
                </div>
              </div>
            </section>

            {/* Licenses & Certifications */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EED9] border-b border-[#AAB7A6]/20 pb-2 mb-3">
                Licenses &amp; Certifications
              </h3>
              {ciscoCert && (
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded-xl">
                  <div>
                    <p className="font-semibold text-[#F0EED9]">
                      {ciscoCert.program} ({ciscoCert.title}) — {ciscoCert.issuer}
                    </p>
                    <p className="text-xs text-[#AAB7A6] mt-0.5">
                      Verified certificate · {ciscoCert.issuedDate}
                    </p>
                  </div>
                  <a
                    href={ciscoCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] transition-colors font-mono text-xs font-semibold"
                  >
                    <Award size={13} />
                    View Credential
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </section>

            {/* Languages */}
            <section>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F0EED9] border-b border-[#AAB7A6]/20 pb-2 mb-3">
                Languages
              </h3>
              <div className="flex flex-wrap gap-6 text-xs sm:text-sm text-[#AAB7A6]">
                {profile.languages.map((lang) => (
                  <p key={lang.name}>
                    <span className="font-semibold text-[#F0EED9]">{lang.name}: </span>
                    {lang.proficiency}
                  </p>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* View 2: Interactive Terminal Manifest */}
        {viewMode === "terminal" && (
          <>
            {/* Quick Hub Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <Link
                href="/education"
                className="flex items-center gap-3 p-3 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 hover:border-[#F0EED9]/45 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#091722] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9]">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F0EED9]">Education</p>
                  <p className="text-[11px] text-[#AAB7A6]">AIUB (2022–2027)</p>
                </div>
              </Link>

              <Link
                href="/skills"
                className="flex items-center gap-3 p-3 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 hover:border-[#F0EED9]/45 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#091722] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9]">
                  <Code2 size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F0EED9]">Tech Stack</p>
                  <p className="text-[11px] text-[#AAB7A6]">Next.js, Node.js, .NET</p>
                </div>
              </Link>

              <Link
                href="/achievements"
                className="flex items-center gap-3 p-3 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 hover:border-[#F0EED9]/45 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#091722] border border-[#AAB7A6]/20 flex items-center justify-center text-[#F0EED9]">
                  <Award size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F0EED9]">Certifications</p>
                  <p className="text-[11px] text-[#AAB7A6]">Cisco IT Essentials</p>
                </div>
              </Link>
            </div>

            <div className="border border-[#AAB7A6]/20 rounded-xl overflow-hidden bg-[#091722]">
              {/* Terminal Titlebar & Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#102330] border-b border-[#AAB7A6]/20 px-4 py-2.5 gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/35" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/60" aria-hidden="true" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F0EED9]/85" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#AAB7A6] ml-2 flex items-center gap-1.5">
                    <Terminal size={12} className="text-[#F0EED9]" />
                    utso@developer-terminal: ~/cv
                  </span>
                </div>

                {/* Interactive Tabs */}
                <div className="flex items-center gap-1 font-mono text-xs flex-wrap">
                  {(["manifest", "skills", "projects", "certs"] as ActiveTab[]).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`min-h-[44px] px-3 py-2 rounded-lg transition-colors ${
                        activeTab === tab
                          ? "bg-[#F0EED9] text-[#091722] font-semibold"
                          : "text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#142A38] active:text-[#F0EED9] active:bg-[#142A38]"
                      }`}
                    >
                      {tab === "manifest"
                        ? "manifest.json"
                        : tab === "skills"
                        ? "skills.sh"
                        : tab === "projects"
                        ? "projects.log"
                        : "certs.log"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Terminal Console Content */}
              <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto max-w-full">
                {activeTab === "manifest" && (
                  <pre className="text-[#F0EED9] leading-relaxed whitespace-pre-wrap break-words">
                    <code>
{`// CANDIDATE PROFILE MANIFEST
{
  "name": "${profile.fullName}",
  "title": "${profile.roleTitle}",
  "location": "${profile.location}",
  "phone": "${profile.phone}",
  "email": "${profile.email}",
  "education": {
    "university": "${profile.university}",
    "degree": "B.Sc. in ${profile.department}",
    "period": "${profile.educationPeriod}"
  },
  "links": {
    "github": "${profile.github}",
    "linkedin": "${profile.linkedin}",
    "facebook": "${profile.facebook}"
  },
  "languages": ["English (Professional Working)", "Bengali (Native)"]
}`}
                    </code>
                  </pre>
                )}

                {activeTab === "skills" && (
                  <div className="space-y-3 leading-relaxed">
                    <div>
                      <span className="text-[#F0EED9] font-bold">$</span>{" "}
                      <span className="text-[#F0EED9]">utso --list-skills --verified</span>
                    </div>
                    <div className="text-[#AAB7A6] pt-1 space-y-2">
                      <div>
                        <span className="text-[#F0EED9]">[LANGUAGES]</span>
                        <div className="pl-4">JavaScript (ES6+), TypeScript, C#, C++, SQL, HTML5, CSS3</div>
                      </div>
                      <div>
                        <span className="text-[#F0EED9]">[FRONTEND]</span>
                        <div className="pl-4">Next.js (App Router), React.js, React Native (Expo), Tailwind CSS</div>
                      </div>
                      <div>
                        <span className="text-[#F0EED9]">[BACKEND]</span>
                        <div className="pl-4">Node.js, Express.js, NestJS, ASP.NET Core (.NET), RESTful APIs</div>
                      </div>
                      <div>
                        <span className="text-[#F0EED9]">[DATABASES_AND_AUTH]</span>
                        <div className="pl-4">PostgreSQL, Microsoft SQL Server, MySQL · JWT Authentication</div>
                      </div>
                      <div>
                        <span className="text-[#F0EED9]">[TOOLS]</span>
                        <div className="pl-4">Git, GitHub, Postman, Vercel, npm, VS Code</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "projects" && (
                  <div className="space-y-4 leading-relaxed">
                    <div>
                      <span className="text-[#F0EED9] font-bold">$</span>{" "}
                      <span className="text-[#F0EED9]">cat ~/portfolio/featured_projects.log</span>
                    </div>
                    <div className="p-3 bg-[#102330] border border-[#AAB7A6]/20 rounded text-[#F0EED9]">
                      <p className="font-bold">[01] SportSphere (Sports Management System)</p>
                      <p className="text-xs text-[#AAB7A6] mt-1">
                        Stack: C# · ASP.NET Core (.NET) · Microsoft SQL Server · JavaScript
                      </p>
                    </div>
                    <div className="p-3 bg-[#102330] border border-[#AAB7A6]/20 rounded text-[#F0EED9]">
                      <p className="font-bold">[02] MediCore (Hospital Management System)</p>
                      <p className="text-xs text-[#AAB7A6] mt-1">
                        Stack: C# · ASP.NET Core (.NET) · Microsoft SQL Server · JavaScript · JWT
                      </p>
                    </div>
                    <div className="p-3 bg-[#102330] border border-[#AAB7A6]/20 rounded text-[#F0EED9]">
                      <p className="font-bold">[03] CampusRide (Mobile Application Concept)</p>
                      <p className="text-xs text-[#AAB7A6] mt-1">
                        Stack: React Native · Expo · Node.js · NestJS
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "certs" && ciscoCert && (
                  <div className="space-y-3 leading-relaxed">
                    <div>
                      <span className="text-[#F0EED9] font-bold">$</span>{" "}
                      <span className="text-[#F0EED9]">verify-credentials --all</span>
                    </div>
                    <div className="p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded">
                      <p className="text-[#F0EED9] font-bold">
                        [CERTIFIED] {ciscoCert.program} ({ciscoCert.title})
                      </p>
                      <p className="text-xs text-[#AAB7A6] mt-1">
                        Issuer: {ciscoCert.issuer} · {ciscoCert.issuedDate}
                      </p>
                      <a
                        href={ciscoCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-3 text-xs text-[#F0EED9] underline hover:text-[#AAB7A6]"
                      >
                        <ExternalLink size={12} />
                        Open Verified Certificate (Google Drive)
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Action Link Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#AAB7A6]/20 no-print">
          <div className="flex items-center gap-2 text-xs text-[#AAB7A6] font-mono">
            <span className="w-2 h-2 rounded-full bg-[#F0EED9]" />
            <span>Profile &amp; credentials verified</span>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-xs font-mono text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-xs font-mono text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-xs font-mono text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] transition-colors"
            >
              <Facebook size={14} />
              <span>Facebook</span>
            </a>
            <Link
              href="/projects"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-2 text-xs font-mono text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] transition-colors"
            >
              <FolderGit2 size={13} />
              <span>Projects</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Terminal Status Footer */}
      <div className="p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
        <p className="font-mono text-xs text-[#AAB7A6]">
          <span className="text-[#F0EED9]">$ </span>
          <span>git log -1 --pretty=format:&quot;resume &amp; cisco certification synced&quot;</span>
        </p>
        <span className="font-mono text-[11px] text-[#F0EED9] bg-[#142A38] px-2.5 py-1 rounded border border-[#AAB7A6]/20 self-start sm:self-auto">
          {profile.roleTitle} · {profile.location}
        </span>
      </div>
    </div>
  );
}
