"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
  animateImageParallax,
} from "@/lib/scroll-choreography";
import { projects, type Project } from "@/config/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { cn } from "@/lib/utils";

type ProjectMeta = {
  roleLabel: string;
  isBright?: boolean;
};

const projectMeta: Record<string, ProjectMeta> = {
  aria: {
    roleLabel: "Co-Founder · AI & Commerce Ops",
    isBright: true,
  },
  audiolux: {
    roleLabel: "Full-Stack · Audio Commerce",
  },
  "nexus-studio": {
    roleLabel: "Co-Founder · Digital Agency",
  },
  "creators-vault": {
    roleLabel: "Creator · Asset Workspace",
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
    <div className="relative flex items-center justify-center overflow-hidden bg-[#F1F6F3] p-2.5 sm:p-3 dark:bg-[#080E0B]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE7E1] bg-white transition-colors duration-200 group-hover:border-[#059669]/40 dark:border-white/[0.12] dark:bg-[#050807] dark:group-hover:border-[#34D399]/45">
        {project.previewImage && !imgError ? (
          <Image
            src={project.previewImage}
            alt={project.previewAlt ?? `${project.title} preview`}
            fill
            className={cn(
              "project-parallax-img h-full w-full scale-110 object-cover object-top transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.13]",
              meta.isBright &&
                "brightness-100 dark:brightness-[0.94] dark:group-hover:brightness-100"
            )}
            onError={() => setImgError(true)}
            sizes={
              isFlagship
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
            priority={isFlagship}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#F1F6F3] dark:bg-[#0C1310]">
            <span className="font-mono text-xs uppercase tracking-widest text-[#4A5D54] dark:text-[#8CA398]">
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
        animateImageParallax(
          Array.from(section.querySelectorAll(".project-parallax-img"))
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
          description="Real products I’ve designed, built, and shipped—from full-stack web apps to AI workflows."
        />

        {/* Top Flagship Card: Aria */}
        {flagship && (
          <div className="plane-perspective">
            <article className="plane-card group overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white transition-colors duration-200 hover:border-[#059669]/50 dark:border-[#243B31] dark:bg-[#0F1814] dark:bg-gradient-to-b dark:from-[#131F1A] dark:to-[#0C1411] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.13),0_18px_42px_-16px_rgba(0,0,0,0.85)] dark:hover:border-[#34D399]/45">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <a
                  href={flagship.link || flagship.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-[#DCE7E1] lg:col-span-7 lg:border-r lg:border-b-0 dark:border-[#1E332A]"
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
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#065F46] dark:text-[#34D399]">
                        {flagshipMeta.roleLabel}
                      </span>
                      <span className="text-[#DCE7E1] dark:text-[#1A2B23]">·</span>
                      <span className="font-mono text-[11px] text-[#4A5D54] dark:text-[#8CA398]">
                        {flagship.year}
                      </span>
                    </div>

                    <h3
                      id="projects-heading"
                      className="mt-3 text-2xl font-semibold tracking-tight text-[#091510] transition-colors group-hover:text-[#065F46] sm:text-[28px] dark:text-[#ECF5F0] dark:group-hover:text-[#34D399]"
                    >
                      {flagship.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
                      {flagship.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {flagship.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#DCE7E1] bg-[#F8FAF9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#091510] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#DCE7E1] pt-4 dark:border-[#1E3229]">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#4A5D54] dark:text-[#8CA398]">
                          Architecture
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#091510] dark:text-[#ECF5F0]">
                          Next.js, NestJS, Redis &amp; PG
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#4A5D54] dark:text-[#8CA398]">
                          AI Focus
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#091510] dark:text-[#ECF5F0]">
                          LangGraph &amp; LangSmith
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#DCE7E1] pt-5 dark:border-[#1E3229]">
                    {flagship.link && (
                      <a
                        href={flagship.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#052E24] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7E1] bg-white px-4 py-2 text-xs font-medium text-[#091510] transition-colors hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4] dark:hover:border-[#34D399]/50 dark:hover:bg-[#192B23] dark:hover:text-[#34D399]"
                      >
                        <span>Code</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(flagship)}
                      className="ml-auto inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#4A5D54] transition-colors hover:text-[#065F46] dark:text-[#8CA398] dark:hover:text-[#34D399]"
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
                className="plane-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white transition-colors duration-200 hover:border-[#059669]/50 dark:border-[#243B31] dark:bg-[#0F1814] dark:bg-gradient-to-b dark:from-[#131F1A] dark:to-[#0C1411] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.13),0_18px_42px_-16px_rgba(0,0,0,0.85)] dark:hover:border-[#34D399]/45"
              >
                <a
                  href={project.link || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-[#DCE7E1] dark:border-[#1E332A]"
                  aria-label={`Open ${project.title}`}
                >
                  <ProjectShowcaseStage project={project} meta={meta} />
                </a>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#065F46] dark:text-[#34D399]">
                        {meta.roleLabel}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-[#4A5D54] dark:text-[#8CA398]">
                        {project.year}
                      </span>
                    </div>

                    <h4 className="mt-2 text-lg font-semibold tracking-tight text-[#091510] transition-colors group-hover:text-[#065F46] dark:text-[#ECF5F0] dark:group-hover:text-[#34D399]">
                      {project.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#DCE7E1] bg-[#F8FAF9] px-2.5 py-1 font-mono text-[11px] font-medium text-[#091510] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE7E1] pt-4 dark:border-[#1E3229]">
                    <div className="flex items-center gap-3.5">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#065F46] transition-colors hover:text-[#052E24] dark:text-[#34D399] dark:hover:text-[#6EE7B7]"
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
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5D54] transition-colors hover:text-[#091510] dark:text-[#8CA398] dark:hover:text-[#ECF5F0]"
                        >
                          <span>Code</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#4A5D54] transition-colors hover:text-[#065F46] dark:text-[#8CA398] dark:hover:text-[#34D399]"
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
