import type { Metadata } from "next";
import MainLayout from "@/app/components/layout/MainLayout";
import { certifications } from "@/app/data/certifications";
import { Award, ExternalLink, Calendar, ShieldCheck, CheckCircle2 } from "lucide-react";
import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";
import LiquidGlassButton from "@/app/components/common/LiquidGlassButton";
import ScrollReveal from "@/app/components/common/ScrollReveal";

export const metadata: Metadata = {
  title: "Certifications & Achievements",
  description:
    "Verified certifications, licenses, and technical credentials of Muhaimin Islam Utso.",
};

export default function AchievementsPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Page header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
            <span aria-hidden="true">{"// "}</span>licenses &amp; certifications
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Certifications &amp; Milestones
          </h1>
          <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed">
            Verified technical certifications and credentials earned throughout my
            computer science and software engineering journey.
          </p>
        </div>

        {/* Certifications List */}
        <section aria-labelledby="certifications-heading" className="space-y-6">
          <h2 id="certifications-heading" className="sr-only">
            Verified Certifications
          </h2>

          {certifications.map((cert) => (
            <ScrollReveal key={cert.id}>
              <LiquidGlassSurface
                as="article"
                className="relative rounded-2xl p-6 sm:p-8"
              >
                <div
                  className="absolute top-0 left-0 bottom-0 w-1 bg-[#F0EED9] rounded-l-2xl"
                  aria-hidden="true"
                />

                <div className="pl-3 sm:pl-4">
                  {/* Top row: badge + date */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md bg-[#F0EED9] text-[#091722] font-semibold">
                      <ShieldCheck size={13} />
                      Verified Credential
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#AAB7A6]">
                      <Calendar size={13} className="text-[#F0EED9]" />
                      {cert.issuedDate}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center flex-shrink-0 text-[#F0EED9]">
                        <Award size={22} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-[#F0EED9]">
                          {cert.program} — {cert.title}
                        </h3>
                        <p className="text-sm font-medium text-[#AAB7A6] mt-1">
                          Issued by {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <LiquidGlassButton
                      href={cert.credentialUrl}
                      external
                      variant="primary"
                      size="md"
                      className="w-full sm:w-auto flex-shrink-0"
                      ariaLabel={`View ${cert.title} credential in Google Drive (opens in new tab)`}
                    >
                      <ExternalLink size={14} />
                      <span>View Credential</span>
                    </LiquidGlassButton>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#AAB7A6] leading-relaxed mb-5">
                    {cert.description}
                  </p>

                  {/* Topics Covered */}
                  <div className="pt-4 border-t border-[#AAB7A6]/20">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#AAB7A6] mb-3">
                      Core Areas Covered
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cert.topics.map((topic) => (
                        <span
                          key={topic}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F0EED9] bg-[#102330] border border-[#AAB7A6]/20 px-2.5 py-1 rounded-md"
                        >
                          <CheckCircle2 size={12} className="text-[#AAB7A6]" />
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </LiquidGlassSurface>
            </ScrollReveal>
          ))}
        </section>

        {/* Terminal Milestone Note */}
        <div className="mt-10 p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-[#AAB7A6] font-mono">
          <span>
            <span aria-hidden="true" className="text-[#F0EED9]">$ </span>
            credentials --verify --source=&quot;Cisco Networking Academy&quot;
          </span>
          <span className="text-[#F0EED9]">● {certifications.length} ACTIVE CREDENTIAL</span>
        </div>
      </div>
    </MainLayout>
  );
}
