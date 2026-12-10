// ─────────────────────────────────────────────────
// Skills data – aligned with current resume & experience
// ─────────────────────────────────────────────────

export interface Skill {
  name: string;
  description?: string;
  icon?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Programming Languages",
    skills: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "C#" },
      { name: "C++" },
      { name: "SQL" },
      { name: "HTML & CSS" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Technologies",
    skills: [
      { name: "Next.js (App Router)" },
      { name: "React.js" },
      { name: "React Native (Expo)" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Frameworks",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "NestJS" },
      { name: "ASP.NET Core (.NET)" },
      { name: "RESTful APIs" },
    ],
  },
  {
    id: "database",
    label: "Databases & ORM",
    skills: [
      { name: "PostgreSQL" },
      { name: "Microsoft SQL Server" },
      { name: "MySQL" },
    ],
  },
  {
    id: "auth",
    label: "Auth & Integrations",
    skills: [
      { name: "JWT (JSON Web Tokens)" },
      { name: "Payment Gateways" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub" },
      { name: "Postman" },
      { name: "Vercel" },
      { name: "npm & VS Code" },
    ],
  },
];
