"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
} from "@/lib/scroll-choreography";
import { projects, type Project } from "@/config/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";

type ProjectMeta = {
  roleLabel: string;
  frameBg: string;
};

const projectMeta: Record<string, ProjectMeta> = {
  aria: {
    roleLabel: "Full Stack · AI & Commerce Ops",
    frameBg: "bg-[#F8FCFA]",
  },
  audiolux: {
    roleLabel: "Full Stack · Audio Commerce",
    frameBg: "bg-[#0B0C0E]",
  },
  "nexus-studio": {
    roleLabel: "Applied AI · Software Studio",
    frameBg: "bg-[#0D1A1C]",
  },
  "creators-vault": {
    roleLabel: "Creator · Asset Workspace",
    frameBg: "bg-[#0C0D16]",
  },
};

function ProjectShowcaseStage({
  project,
  meta,
  isFlagship = false,
}: {
  project: Project;
  meta: ProjectMeta;
  isFlagship?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden bg-[#ECF5F0] p-2.5 sm:p-3">
      <div
        className={cn(
          "relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#DCE7E1] shadow-[0_4px_16px_-6px_rgba(5,46,36,0.14)] transition-[border-color,box-shadow] duration-300 group-hover:border-[#065F46]/45 group-hover:shadow-[0_10px_24px_-8px_rgba(5,46,36,0.22)]",
          meta.frameBg
        )}
      >
        {project.previewImage && !imgError ? (
          <Image
            src={project.previewImage}
            alt={project.previewAlt ?? `${project.title} preview`}
            fill
            className="h-full w-full object-contain object-center transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.015]"
            onError={() => setImgError(true)}
            sizes={
              isFlagship
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
            priority={isFlagship}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#ECF5F0]">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5D7369]">
              {project.title}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateSectionDivider(section);
        animateHeadingCurtain(section);
        animatePlaneSettle(
          Array.from(section.querySelectorAll(".plane-card"))
        );
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const flagship = projects[0];
  const supporting = projects.slice(1);
  const flagshipMeta = projectMeta[flagship?.id] ?? projectMeta.aria;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="projects-heading"
    >
      <div id="projects" className="sr-only" aria-hidden="true" />
      <SectionDivider />
      <div className="section-padding section-container">
        <SectionHeading
          label="SELECTED WORK"
          title="Featured projects"
          description="Projects I have designed, built, and shipped across web apps and AI workflows."
        />

        {/* Top Flagship Card: Aria */}
        {flagship && (
          <div className="plane-perspective">
            <article className="plane-card group overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white transition-colors duration-200 hover:border-[#065F46]/45">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <a
                  href={flagship.link || flagship.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-[#DCE7E1] lg:col-span-7 lg:border-r lg:border-b-0"
                  aria-label={`Visit ${flagship.title} live site`}
                >
                  <ProjectShowcaseStage
                    project={flagship}
                    meta={flagshipMeta}
                    isFlagship
                  />
                </a>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#065F46]">
                        {flagshipMeta.roleLabel}
                      </span>
                      <span className="text-[#DCE7E1]">·</span>
                      <span className="font-mono text-[11px] text-[#5D7369]">
                        {flagship.year}
                      </span>
                    </div>

                    <h3
                      id="projects-heading"
                      className="mt-3 text-2xl font-semibold tracking-tight text-[#091510] transition-colors group-hover:text-[#065F46] sm:text-[28px]"
                    >
                      {flagship.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D54]">
                      {flagship.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {flagship.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#DCE7E1] bg-[#ECF5F0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#052E24]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#DCE7E1] pt-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#5D7369]">
                          Architecture
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#091510]">
                          Next.js, NestJS, Redis &amp; PG
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#5D7369]">
                          AI Focus
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#091510]">
                          LangGraph &amp; LangSmith
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#DCE7E1] pt-5">
                    {flagship.link && (
                      <a
                        href={flagship.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0A4536] bg-[#052E24] px-4 py-2 text-xs font-medium text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] transition-colors hover:bg-[#084234]"
                      >
                        <span>Live</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {flagship.github && (
                      <a
                        href={flagship.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7E1] bg-white px-4 py-2 text-xs font-medium text-[#1D352B] transition-colors hover:border-[#065F46]/45 hover:bg-[#F2F7F4] hover:text-[#052E24]"
                      >
                        <span>Code</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(flagship)}
                      className="ml-auto inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#4A5D54] transition-colors hover:text-[#065F46]"
                    >
                      <span>Details</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Bottom Row: AudioLux, Creators Vault, Nexus Studio */}
        <div className="plane-perspective mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {supporting.map((project) => {
            const meta = projectMeta[project.id] ?? projectMeta.audiolux;

            return (
              <article
                key={project.id}
                className="plane-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white transition-colors duration-200 hover:border-[#065F46]/45"
              >
                <a
                  href={project.link || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-[#DCE7E1]"
                  aria-label={`Open ${project.title}`}
                >
                  <ProjectShowcaseStage project={project} meta={meta} />
                </a>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#065F46]">
                        {meta.roleLabel}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-[#5D7369]">
                        {project.year}
                      </span>
                    </div>

                    <h4 className="mt-2 text-lg font-semibold tracking-tight text-[#091510] transition-colors group-hover:text-[#065F46]">
                      {project.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-[#4A5D54]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#DCE7E1] bg-[#ECF5F0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#052E24]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE7E1] pt-4">
                    <div className="flex items-center gap-3.5">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#065F46] transition-colors hover:text-[#052E24]"
                        >
                          <span>Live</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5D54] transition-colors hover:text-[#091510]"
                        >
                          <span>Code</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#4A5D54] transition-colors hover:text-[#065F46]"
                    >
                      <span>Details</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
