import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/app/data/profile";

export default function AboutPreview() {
  return (
    <section className="py-20 bg-[#102330]" aria-labelledby="about-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
              <span aria-hidden="true">{"// "}</span>about me
            </p>
            <h2
              id="about-preview-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F0EED9] mb-4"
            >
              Who is UTSO?
            </h2>
            <p className="text-[#AAB7A6] text-lg leading-relaxed mb-6">
              {profile.objective}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#F0EED9] hover:text-[#AAB7A6] transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded"
            >
              Read More About Me
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Stats/highlights */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Projects Built", value: "3+", sub: "Web, Enterprise & Mobile" },
              { label: "Core Stack", value: "Full-Stack", sub: "Next.js, Node.js & .NET" },
              { label: "University", value: "AIUB", sub: "CSE (2022 – Expected 2027)" },
              { label: "Certified", value: "Cisco", sub: "IT Essentials" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-5"
              >
                <p className="text-2xl font-bold text-[#F0EED9] mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-[#F0EED9]/90 mb-0.5">{stat.label}</p>
                <p className="text-xs text-[#AAB7A6]">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
