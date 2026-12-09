import type { Metadata } from "next";
import MainLayout from "@/app/components/layout/MainLayout";
import { GraduationCap, Calendar, MapPin, BookOpen, Award, School } from "lucide-react";
import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";
import ScrollReveal from "@/app/components/common/ScrollReveal";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Education history of Muhaimin Islam Utso – AIUB (2022 – Expected 2027), Khulna Model School and College, and Khulna Zilla School.",
};

const educationHistory = [
  {
    id: "aiub",
    level: "Undergraduate Degree",
    institution: "American International University-Bangladesh (AIUB)",
    degree: "Bachelor of Science in Computer Science and Engineering (CSE)",
    period: "2022 – Expected 2027",
    location: "Dhaka, Bangladesh",
    statusBadge: "Currently Enrolled",
    statusNote: "Status: Active student. Graduation date and CGPA will be updated upon completion.",
    description:
      "The CSE curriculum at AIUB focuses on core computer science foundations, object-oriented programming, data structures, algorithms, database management systems, software engineering methodologies, and hands-on system development.",
    icon: GraduationCap,
  },
  {
    id: "hsc",
    level: "Higher Secondary Certificate (HSC)",
    institution: "Khulna Model School and College",
    degree: "Higher Secondary Certificate (HSC)",
    period: "Science Stream",
    location: "Khulna, Bangladesh",
    statusBadge: "Completed",
    statusNote: "Discipline: Science Group (Physics, Chemistry, Higher Mathematics, ICT)",
    description:
      "Completed higher secondary education in the Science stream with a focus on analytical thinking, advanced mathematics, and foundational computer science principles.",
    icon: School,
  },
  {
    id: "ssc",
    level: "Secondary School Certificate (SSC)",
    institution: "Khulna Zilla School",
    degree: "Secondary School Certificate (SSC)",
    period: "Science Stream",
    location: "Khulna, Bangladesh",
    statusBadge: "Completed",
    statusNote: "Discipline: Science Group (General Science & Mathematics)",
    description:
      "Completed secondary school certificate at Khulna Zilla School, building a strong academic foundation in mathematics, physical sciences, and logical problem solving.",
    icon: Award,
  },
];

export default function EducationPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Page header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
            <span aria-hidden="true">{"// "}</span>education
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Academic Background
          </h1>
          <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed">
            My educational journey from school foundations to university-level computer science.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="space-y-8">
          {educationHistory.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.id} delay={idx * 80}>
                <section aria-labelledby={`${item.id}-heading`}>
                  <LiquidGlassSurface className="relative rounded-2xl p-6 sm:p-8">
                    {/* Left accent bar */}
                    <div
                      className="absolute top-0 left-0 bottom-0 w-1 bg-[#F0EED9] rounded-l-2xl"
                      aria-hidden="true"
                    />

                    <div className="pl-3 sm:pl-4">
                      {/* Header: Level & Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs text-[#AAB7A6] uppercase tracking-wider">
                          {item.level}
                        </span>
                        <span
                          className={`text-xs font-mono px-2.5 py-0.5 rounded-md border ${
                            item.statusBadge === "Currently Enrolled"
                              ? "bg-[#F0EED9] text-[#091722] border-[#F0EED9] font-semibold"
                              : "bg-[#102330] text-[#F0EED9] border-[#AAB7A6]/25"
                          }`}
                        >
                          {item.statusBadge}
                        </span>
                      </div>

                      {/* Institution title */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center flex-shrink-0 text-[#F0EED9]">
                          <Icon size={22} />
                        </div>
                        <div className="min-w-0">
                          <h2
                            id={`${item.id}-heading`}
                            className="text-xl sm:text-2xl font-bold text-[#F0EED9]"
                          >
                            {item.institution}
                          </h2>
                          <p className="text-[#AAB7A6] font-medium text-sm sm:text-base mt-0.5">
                            {item.degree}
                          </p>
                        </div>
                      </div>

                      {/* Details row */}
                      <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-4 text-xs sm:text-sm text-[#AAB7A6]">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-[#F0EED9]" />
                          <span>{item.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-[#F0EED9]" />
                          <span>{item.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <BookOpen size={14} className="text-[#F0EED9]" />
                          <span>Science Track</span>
                        </div>
                      </div>

                      {/* Terminal Status / Discipline Note */}
                      <div className="p-3.5 bg-[#102330]/90 border border-[#AAB7A6]/20 rounded-lg mb-4">
                        <p className="text-xs font-mono text-[#F0EED9] leading-relaxed">
                          <span aria-hidden="true" className="text-[#AAB7A6]">$ </span>
                          {item.statusNote}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-[#AAB7A6] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </LiquidGlassSurface>
                </section>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Informative Note */}
        <div className="mt-10 p-4 bg-[#102330] border border-[#AAB7A6]/20 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-[#AAB7A6] font-mono">
          <span><span aria-hidden="true">{"// "}</span>Verified academic records: AIUB · Khulna Model School &amp; College · Khulna Zilla School</span>
          <span className="text-[#F0EED9]">● VERIFIED</span>
        </div>
      </div>
    </MainLayout>
  );
}
