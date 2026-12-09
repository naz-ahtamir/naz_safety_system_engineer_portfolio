"use client";

import { useEffect, useRef, useState } from "react";

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  background: string;
  challenge: string;
  solution?: string;
  result?: string;
  techStack: string[];
  liveUrl?: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  reverse?: boolean;
}

const DESKTOP_WIDTH = 1280;
const DESKTOP_HEIGHT = 960;

export default function ProjectCard({ project, reverse = false }: ProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(544 / DESKTOP_WIDTH);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / DESKTOP_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`flex flex-col ${
        reverse ? "md:flex-row-reverse" : "md:flex-row"
      } md:items-start gap-8 lg:gap-10`}
      style={{ fontFamily: "var(--font-typewriter)" }}
    >
      {/* LEFT: clickable scaled desktop embed column (matches /about aside layout, +30% wider) */}
      {project.liveUrl && (
        <aside className="w-full max-w-[26rem] mx-auto md:mx-0 md:w-[19.5rem] lg:w-[26rem] xl:w-[34rem] md:max-w-none shrink-0 md:sticky md:top-8 md:self-start">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="block w-full overflow-hidden border border-black bg-white hover:opacity-90 transition-opacity"
          >
            <div
              ref={containerRef}
              className="relative w-full aspect-[4/3] overflow-hidden bg-white"
            >
              <iframe
                src={project.liveUrl}
                title={project.title}
                scrolling="no"
                tabIndex={-1}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
                className="absolute top-0 left-0 border-0 pointer-events-none select-none overflow-hidden bg-white"
                style={{
                  width: `${DESKTOP_WIDTH}px`,
                  height: `${DESKTOP_HEIGHT}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                }}
              />
            </div>
          </a>
        </aside>
      )}

      {/* RIGHT (or LEFT when reversed): project narrative */}
      <article
        className={`flex-1 space-y-6 min-w-0 ${
          reverse ? "md:text-right" : ""
        }`}
      >
        <header className="border-b border-black pb-2">
          <h2 className="text-sm sm:text-base uppercase tracking-wider font-bold">
            {project.title}
          </h2>
        </header>

        <div className="space-y-5 text-sm leading-relaxed">
          <section className="space-y-1.5">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-700">
              Overview
            </h3>
            <p>{project.summary}</p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-700">
              Background
            </h3>
            <p className="text-gray-700">{project.background}</p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-700">
              Challenge
            </h3>
            <p className="text-gray-700">{project.challenge}</p>
          </section>

          {project.solution && (
            <section className="space-y-1.5">
              <h3 className="text-xs uppercase tracking-widest font-bold text-gray-700">
                Solution
              </h3>
              <p className="text-gray-700">{project.solution}</p>
            </section>
          )}

          {project.result && (
            <section className="space-y-1.5">
              <h3 className="text-xs uppercase tracking-widest font-bold text-gray-700">
                Result &amp; Impact
              </h3>
              <p className="text-gray-700">{project.result}</p>
            </section>
          )}

          <section className="space-y-2">
            <h3 className="text-xs uppercase tracking-widest font-bold text-gray-700">
              Tech Stack
            </h3>
            <ul
              className={`flex flex-wrap gap-2 list-none ${
                reverse ? "md:justify-end" : ""
              }`}
            >
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="text-xs border border-gray-300 px-2.5 py-1 bg-neutral-50"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
