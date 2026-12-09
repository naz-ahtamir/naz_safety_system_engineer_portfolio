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
    summary:
      "An end-to-end OHS digitalization web application that I designed, built, and deployed myself—covering PostgreSQL database architecture, NestJS APIs, and the Next.js frontend. The system includes multi-tier approval workflows, digital signatures, automated PDF/Excel reporting, real-time notifications, and three-tier RBAC (Admin, Supervisor, User) supporting all 12 SMK3 elements.",
    background:
      "This project started from the practical challenges I experienced directly in daily OHS operations. For a long time, safety records, inspection forms, and audit follow-ups (PICA) were handled manually across different divisions, often using paper or scattered files with inconsistent formats. I built this system gradually and continue to develop it with a clear goal: to centralize all OHS data in one reliable platform, reduce paper usage, standardize safety forms across departments, make OHS information easier to access for everyone involved, and streamline both internal and external audit preparation under Indonesia's PP No. 50 of 2012 (SMK3).",
    challenge:
      "Translating all 12 SMK3 elements and PICA corrective-action workflows into a unified digital system without disrupting daily field operations—requiring strict three-tier RBAC (Admin, Supervisor, User), multi-tier finding approvals, digital sign-offs, real-time notifications, and automated PDF/Excel exports.",
    solution:
      "Architected a centralized PostgreSQL database and modular NestJS 11 backend paired with a Next.js frontend, enabling role-based multi-tier finding approvals, digital sign-offs, standardized digital forms, automated PDF/Excel exports, and a structured PICA corrective-action workflow.",
    result:
      "Established a foundational digital OHS platform that centralizes compliance data, cuts down manual paperwork, and provides the core technical architecture for ongoing OHS system development and broader SMK3 digitalization.",
    techStack: [
      "Next.js",
      "TypeScript",
      "NestJS 11",
      "PostgreSQL",
      "Three-Tier RBAC",
      "PDF/Excel Automation",
    ],
    liveUrl: "https://erm-system-information.vercel.app/",
  },
  {
    id: "fatigue-and-ergonomy-monitoring",
    title: "ERM — Fatigue & Ergonomy Monitoring",
    summary:
      "A camera-assisted web application designed specifically for office workers to detect fatigue, posture ergonomics, eye health/strain, and work stress directly through the browser—paired with guided relaxation breathing exercises and office stretching routines.",
    background:
      "Office-based workers often spend long hours in front of screens without noticing gradual declines in posture, eye comfort, fatigue levels, or rising work stress. Unlike industrial field inspections, office occupational health requires continuous, non-intrusive self-monitoring and immediate preventive habits. I built this application to help office workers check their physical and mental readiness in real time and take guided micro-breaks during the workday.",
    challenge:
      "Running camera-based detection for fatigue, ergonomics, eye health, and work stress smoothly in the browser while keeping the interface calm, private, and actionable—so detection immediately connects to practical recovery guidance rather than just showing numbers.",
    solution:
      "Built a responsive browser-based web application that connects to the user's webcam to monitor fatigue, ergonomic posture, eye strain, and stress indicators, seamlessly paired with interactive relaxation breathing guides and desk-friendly stretching routines between work tasks.",
    result:
      "Delivered an accessible, self-service office ergonomics and wellness tool that encourages healthier screen habits, early fatigue and stress awareness, and regular guided recovery breaks throughout the workday.",
    techStack: [
      "React",
      "Vite",
      "Webcam Integration",
      "Computer Vision / Browser Detection",
      "Responsive UI",
    ],
    liveUrl: "https://fatique-and-ergonomy-monitoring-off.vercel.app/",
  },
];

export default function ProjectsPage() {
  return (
    <div
      className="space-y-12 py-6 sm:py-8 lg:py-10"
      style={{ fontFamily: "var(--font-typewriter)" }}
    >
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          reverse={index % 2 === 1}
        />
      ))}
    </div>
  );
}
