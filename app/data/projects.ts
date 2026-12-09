// ─────────────────────────────────────────────────
// Projects data – aligned with verified repositories & resume
// ─────────────────────────────────────────────────

export type ProjectStatus = "completed" | "in-development" | "academic" | "concept";

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  status: ProjectStatus;
  technologies: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  features: string[];
  challenges?: string[];
  learningOutcomes?: string[];
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "aiub-sports-event-management",
    title: "SportSphere (Sports Management System)",
    shortDescription:
      "Institutional sports management system automating inter-university tournament scheduling, team registration, and player verification.",
    description:
      "SportSphere (AIUB Sports Event Management System) is an institutional sports management system built with C#, ASP.NET Core (.NET), Microsoft SQL Server, and JavaScript. It automates inter-university tournament scheduling, team registration, player profile verification, and automated equipment inventory and issuance auditing.",
    category: "Full-Stack / Enterprise App",
    status: "academic",
    technologies: ["C#", "ASP.NET Core (.NET)", "Microsoft SQL Server", "JavaScript", "Windows Forms", "OOP"],
    repositoryUrl:
      "https://github.com/MuhaiminIslamUtso/aiub-sports-event-management-system",
    features: [
      "Automated inter-university tournament scheduling and team registration",
      "Player profile verification and eligibility workflows",
      "Normalized relational database schemas with stored procedures in MS SQL Server",
      "ACID transactions preventing slot-booking conflicts and data redundancy",
      "Role-specific interfaces for university athletes, coaches, and sports administrators",
      "Automated equipment inventory and issuance auditing",
    ],
    challenges: [
      "Preventing concurrent tournament slot-booking conflicts and redundant registrations",
      "Designing a normalized relational database schema backed by stored procedures and ACID transactions",
      "Supporting distinct workflows cleanly across athlete, coach, and administrator roles",
    ],
    learningOutcomes: [
      "Transactional relational database architecture in Microsoft SQL Server",
      "Role-based UI and workflow engineering in C# and ASP.NET Core (.NET)",
      "Automated equipment inventory auditing and conflict-free scheduling logic",
    ],
  },
  {
    id: "2",
    slug: "hospital-management-system",
    title: "MediCore (Hospital Management System)",
    shortDescription:
      "Modular healthcare management application handling doctor-patient appointment scheduling, inpatient bed allocation, and automated billing.",
    description:
      "MediCore (Hospital Management System) is a modular healthcare management application developed using C#, ASP.NET Core (.NET), Microsoft SQL Server, and JavaScript. It handles doctor-patient appointment scheduling, inpatient bed allocation, automated billing generation, JWT-secured RESTful APIs, and indexed electronic medical records (EMR).",
    category: "Full-Stack / Healthcare App",
    status: "academic",
    technologies: ["C#", "ASP.NET Core (.NET)", "Microsoft SQL Server", "JavaScript", "JWT", "RESTful APIs"],
    repositoryUrl:
      "https://github.com/MuhaiminIslamUtso/hospital-management-system-csharp",
    features: [
      "Doctor-patient appointment scheduling and outpatient workflow tracking",
      "Inpatient ward and bed allocation management",
      "Automated patient billing generation and invoicing",
      "Secure RESTful API endpoints fortified with JWT authentication",
      "Request validation middleware and encrypted password hashing",
      "Database indexation on electronic medical records (EMR) for fast lookups",
    ],
    challenges: [
      "Modeling interconnected healthcare workflows across patients, doctors, wards, and billing",
      "Securing sensitive endpoints with JWT authentication, middleware validation, and hashed credentials",
      "Optimizing query execution speed on growing electronic medical records (EMR)",
    ],
    learningOutcomes: [
      "Implementing secure RESTful API authentication and password hashing best practices",
      "Database indexation strategies in MS SQL Server to accelerate EMR record lookups",
      "Modular healthcare domain architecture using C# and ASP.NET Core (.NET)",
    ],
  },
  {
    id: "3",
    slug: "campusride",
    title: "CampusRide",
    shortDescription:
      "A university-focused student ride-sharing mobile application — currently in active development.",
    description:
      "CampusRide is a mobile application concept designed to connect university students who need rides with students who can provide them. Built with React Native and Expo for the mobile client alongside a NestJS and TypeScript backend, it focuses on safe, convenient campus commuting.",
    category: "Mobile Application",
    status: "in-development",
    technologies: ["React Native", "Expo", "Node.js", "NestJS", "TypeScript"],
    features: [
      "Student ride request and offer matching",
      "University campus-focused location features",
      "Student verification system (planned)",
      "In-app communication between riders and drivers (planned)",
      "Ride history and profile management (planned)",
      "Safety-focused community features (planned)",
    ],
    challenges: [
      "Designing an intuitive mobile UX for real-time ride matching",
      "Building secure student identity verification",
      "Structuring a scalable NestJS backend architecture",
      "Handling real-time location and communication features",
    ],
    learningOutcomes: [
      "React Native and Expo mobile development workflow",
      "NestJS backend architecture and REST API design",
      "TypeScript across both frontend and backend",
      "Mobile UX design considerations",
    ],
    highlights: ["In active development", "Full-stack mobile project"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string): Project[] {
  return projects.filter((p) => p.slug !== currentSlug).slice(0, 2);
}
