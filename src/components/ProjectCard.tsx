"use client";

import { useState } from "react";

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  status?: string;
  summary: string;
  background: string;
  challenge: string;
  solution?: string;
  result?: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [showEmbed, setShowEmbed] = useState(true);

  return (
    <section
      className="space-y-5 border-b border-gray-200 pb-10 last:border-b-0 last:pb-0"
      style={{ fontFamily: "var(--font-typewriter)" }}
    >
      {/* Project Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-black pb-2">
        <div>
          <h2 className="text-sm sm:text-base uppercase tracking-wider font-bold">
            {project.title}
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {project.year}
            {project.status ? ` · ${project.status}` : ""}
          </p>
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-widest">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-600"
              >
                Open Live Site ↗
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-600"
              >
                Repository ↗
              </a>
            )}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="space-y-4 text-sm leading-relaxed">
        <div>
          <p className="text-xs uppercase tracking-widest font-bold text-gray-700 mb-1">
            Overview
          </p>
          <p>{project.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <p className="text-xs uppercase tracking-widest font-bold text-gray-700 mb-1">
              Background
            </p>
            <p className="text-gray-700">{project.background}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest font-bold text-gray-700 mb-1">
              Challenge
            </p>
            <p className="text-gray-700">{project.challenge}</p>
          </div>

          {project.solution && (
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-gray-700 mb-1">
                Solution
              </p>
              <p className="text-gray-700">{project.solution}</p>
            </div>
          )}

          {project.result && (
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-gray-700 mb-1">
                Result &amp; Impact
              </p>
              <p className="text-gray-700">{project.result}</p>
            </div>
          )}
        </div>

        {/* Tech Stack */}
        <div>
          <p className="text-xs uppercase tracking-widest font-bold text-gray-700 mb-2">
            Tech Stack
          </p>
          <ul className="flex flex-wrap gap-2 list-none">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="text-xs border border-gray-300 px-2.5 py-1 bg-neutral-50"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Live Site Embed */}
      {project.liveUrl && (
        <div className="space-y-2 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="uppercase tracking-widest font-bold text-gray-700">
              Live Preview
            </span>
            <button
              type="button"
              onClick={() => setShowEmbed((prev) => !prev)}
              className="underline text-gray-600 hover:text-black cursor-pointer uppercase tracking-wider"
            >
              {showEmbed ? "Hide Preview" : "Show Preview"}
            </button>
          </div>

          {showEmbed && (
            <div className="w-full border border-black bg-neutral-50 overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-gray-300 bg-white text-xs text-gray-500">
                <span className="truncate">{project.liveUrl}</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 underline hover:text-black"
                >
                  Open ↗
                </a>
              </div>
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10]">
                <iframe
                  src={project.liveUrl}
                  title={`${project.title} live preview`}
                  className="w-full h-full border-0 bg-white"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
