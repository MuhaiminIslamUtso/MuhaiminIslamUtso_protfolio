// ─────────────────────────────────────────────────
// Certifications & Verified Credentials Data
// ─────────────────────────────────────────────────

export interface Certification {
  id: string;
  title: string;
  program: string;
  issuer: string;
  issuedDate: string;
  credentialUrl: string;
  description: string;
  topics: string[];
}

export const certifications: Certification[] = [
  {
    id: "cisco-it-essentials",
    title: "IT Essentials",
    program: "Cisco Networking Academy Certification",
    issuer: "Cisco Networking Academy (Cisco)",
    issuedDate: "November 2026",
    credentialUrl:
      "https://drive.google.com/file/d/1-AEWDaqjJGahJUcZpAYo7AZsdx--hHur/view?pli=1",
    description:
      "Completed the Cisco Networking Academy IT Essentials certification covering computer hardware architecture, operating system installation and maintenance, networking fundamentals, system troubleshooting, and IT security essentials.",
    topics: [
      "PC Hardware & Architecture",
      "Operating Systems & CLI",
      "Networking Fundamentals",
      "System Troubleshooting",
      "IT Security Basics",
    ],
  },
];
