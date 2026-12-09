import type { Metadata } from "next";
import ProjectCard, { type ProjectItem } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software engineering and OHS digitalization projects developed by Nasaruddin, ST — including production systems, tech stacks, backgrounds, and challenges.",
  alternates: {
    canonical: "https://www.nasaruddin-st.site/projects",
  },
  openGraph: {
    title: "Projects — Nasaruddin, ST",
    description:
      "Software engineering and OHS digitalization projects developed by Nasaruddin, ST.",
    url: "https://www.nasaruddin-st.site/projects",
  },
};

export const projects: ProjectItem[] = [
  {
    id: "erm-system-information",
    title: "ERM System Information",
    year: "June - September 2026",
    status: "Sole Full-Stack & Backend Developer · Production",
    summary:
      "Owned the full development lifecycle from PostgreSQL database architecture and NestJS APIs to the Next.js frontend and production deployment. Built multi-tier approval workflows, digital signatures, automated PDF/Excel reporting, real-time notifications, and three-tier RBAC (Admin, Supervisor, User), supporting the implementation of all 12 SMK3 elements.",
    background:
      "OHS reporting and audit follow-ups (PICA) relied on manual processes, making compliance tracking fragmented and difficult to monitor under Indonesia's PP No. 50 of 2012 (SMK3).",
    challenge:
      "Designing an auditable, end-to-end digital workflow covering all 12 SMK3 elements—requiring strict three-tier RBAC (Admin, Supervisor, User), multi-tier finding approvals, digital sign-offs, real-time notifications, and automated PDF/Excel exports.",
    solution:
      "Architected a centralized PostgreSQL (Supabase) database and modular NestJS 11 backend supporting role-based multi-tier finding approvals, digital sign-offs, automated PDF/Excel exports, and a PICA corrective-action workflow.",
    result:
      "Established a foundational digital OHS platform, providing the technical architecture and core workflows for the company's future OHS system development and broader SMK3 digitalization.",
    techStack: [
      "Next.js",
      "TypeScript",
      "NestJS 11",
      "PostgreSQL (Supabase)",
      "Three-Tier RBAC",
      "PDF/Excel Automation",
    ],
    liveUrl: "https://erm-system-information.vercel.app/",
  },
];

export default function ProjectsPage() {
  return (
    <article
      className="space-y-10 py-6 sm:py-8 lg:py-10"
      style={{ fontFamily: "var(--font-typewriter)" }}
    >
      <div className="space-y-12">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </article>
  );
}
