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
      {
        name: "JavaScript (ES6+)",
        description: "Core language for modern full-stack web applications and interactive UIs.",
        icon: "JS",
      },
      {
        name: "TypeScript",
        description: "Type-safe JavaScript across React, Next.js, Node.js, and NestJS APIs.",
        icon: "TS",
      },
      {
        name: "C#",
        description: "Object-oriented development with ASP.NET Core (.NET) and desktop systems.",
        icon: "C#",
      },
      {
        name: "C++",
        description: "Foundational algorithms, data structures, and systems programming.",
        icon: "C++",
      },
      {
        name: "SQL",
        description: "Structured queries, stored procedures, ACID transactions, and indexing.",
        icon: "SQL",
      },
      {
        name: "HTML5 & CSS3",
        description: "Semantic markup, responsive grid/flexbox layouts, and accessible UI styling.",
        icon: "WEB",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Technologies",
    skills: [
      {
        name: "Next.js (App Router)",
        description: "Full-stack React framework for fast, SEO-friendly production web apps.",
        icon: "NX",
      },
      {
        name: "React.js",
        description: "Component-driven UI engineering with hooks, state management, and performance focus.",
        icon: "Re",
      },
      {
        name: "React Native (Expo)",
        description: "Cross-platform mobile development for iOS and Android applications.",
        icon: "RN",
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first styling system for clean, responsive, maintainable interfaces.",
        icon: "TW",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & Frameworks",
    skills: [
      {
        name: "Node.js",
        description: "JavaScript server runtime for scalable backend services.",
        icon: "Nd",
      },
      {
        name: "Express.js",
        description: "Lightweight Node.js framework for structured RESTful web APIs and middleware.",
        icon: "Ex",
      },
      {
        name: "NestJS",
        description: "Modular TypeScript backend architecture for enterprise-grade APIs.",
        icon: "Ne",
      },
      {
        name: "ASP.NET Core (.NET)",
        description: "High-performance C# web framework powering SportSphere and MediCore.",
        icon: ".NET",
      },
      {
        name: "RESTful APIs",
        description: "Type-safe endpoints with request validation middleware and clean contracts.",
        icon: "API",
      },
    ],
  },
  {
    id: "database",
    label: "Databases & ORM",
    skills: [
      {
        name: "PostgreSQL",
        description: "Open-source relational database for reliable full-stack applications.",
        icon: "PG",
      },
      {
        name: "Microsoft SQL Server",
        description: "Enterprise RDBMS with stored procedures, ACID transactions, and EMR indexing.",
        icon: "MS",
      },
      {
        name: "MySQL",
        description: "Relational database management for structured web applications.",
        icon: "My",
      },
    ],
  },
  {
    id: "auth",
    label: "Auth & Integrations",
    skills: [
      {
        name: "JWT (JSON Web Tokens)",
        description: "Stateless token authentication, role-based access, and password hashing.",
        icon: "JWT",
      },
      {
        name: "Payment Gateways",
        description: "Automated billing flows and gateway integration patterns.",
        icon: "PAY",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    skills: [
      {
        name: "Git & GitHub",
        description: "Version control, branching workflows, and collaborative code hosting.",
        icon: "Git",
      },
      {
        name: "Postman",
        description: "REST API endpoint testing, request validation, and documentation.",
        icon: "PM",
      },
      {
        name: "Vercel",
        description: "Zero-config cloud deployment platform for Next.js and React apps.",
        icon: "VC",
      },
      {
        name: "npm & VS Code",
        description: "Package management and primary TypeScript/Web development environment.",
        icon: "VS",
      },
    ],
  },
];
