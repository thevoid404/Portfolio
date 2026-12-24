"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import type { Project } from "@/config/site-data";
import { cn } from "@/lib/utils";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!project || !overlayRef.current || !panelRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" }
      );
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    },
    { dependencies: [project?.id] }
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleClose = () => {
    if (!overlayRef.current || !panelRef.current) {
      onClose();
      return;
    }
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      onClose();
      return;
    }
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
    });
    gsap.to(panelRef.current, {
      opacity: 0,
      y: 12,
      scale: 0.98,
      duration: 0.2,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-[#052E24]/45 backdrop-blur-md"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className={cn(
          "relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DCE7E1] bg-white shadow-[0_24px_56px_-16px_rgba(5,46,36,0.28)]"
        )}
        data-lenis-prevent
      >
        <div className="relative flex h-32 items-end border-b border-[#DCE7E1] bg-[#052E24] p-6 sm:h-40 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#A7F3D0]">
            {project.year} · {project.role}
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#0A4536] bg-[#084234] text-white transition-colors hover:bg-[#065F46]"
            aria-label="Close project details"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M1 1l12 12M13 1L1 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h2
            id="modal-title"
            className="text-3xl font-semibold tracking-tight text-[#091510]"
          >
            {project.title}
          </h2>
          <p className="mt-2 text-lg text-[#065F46]">{project.tagline}</p>

          <p className="mt-5 text-base leading-relaxed text-[#4A5D54]">
            {project.longDescription}
          </p>

          <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#DCE7E1] py-6">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center sm:text-left">
                <p className="text-lg font-semibold text-[#065F46] sm:text-xl">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#5D7369]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#DCE7E1] bg-[#ECF5F0] px-3 py-1 font-mono text-xs text-[#052E24]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0A4536] bg-[#052E24] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] transition-colors hover:bg-[#084234]"
              >
                View live
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7E1] bg-white px-5 py-2.5 text-sm font-medium text-[#1D352B] transition-colors hover:border-[#065F46]/45 hover:bg-[#F2F7F4] hover:text-[#052E24]"
              >
                Source code
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.kaggleUrl && (
              <a
                href={project.kaggleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0A4536] bg-[#052E24] px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] transition-colors hover:bg-[#084234]"
              >
                Kaggle Notebook
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.certificateUrl && (
              <a
                href={project.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F0DCA8] bg-[#FEF9EC] px-5 py-2.5 text-sm font-medium text-[#925E18] transition-colors hover:border-[#925E18]/50"
              >
                Award / Certificate
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
