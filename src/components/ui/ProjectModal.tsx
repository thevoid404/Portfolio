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
        className="absolute inset-0 bg-[#052E24]/50 backdrop-blur-md dark:bg-black/75"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className={cn(
          "relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DCE7E1] bg-white dark:border-[#243B31] dark:bg-[#0F1814] dark:bg-gradient-to-b dark:from-[#131F1A] dark:to-[#0C1411] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.13),0_24px_56px_-16px_rgba(0,0,0,0.9)]"
        )}
        data-lenis-prevent
      >
        <div
          className={cn(
            "relative flex h-32 items-end border-b border-[#DCE7E1] bg-[#052E24] p-6 sm:h-40 sm:p-8 dark:border-[#1A2B23] dark:bg-[#071F18]"
          )}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#6EE7B7]">
            {project.year} · {project.role}
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#165944] bg-[#07261E] text-[#ECFDF5] transition-colors hover:bg-[#0B352A]"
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
            className="text-3xl font-semibold tracking-tight text-[#091510] dark:text-[#ECF5F0]"
          >
            {project.title}
          </h2>
          <p className="mt-2 text-lg text-[#065F46] dark:text-[#34D399]">
            {project.tagline}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
            {project.longDescription}
          </p>

          <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#DCE7E1] py-6 dark:border-[#1E3229]">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center sm:text-left">
                <p className="text-lg font-semibold text-[#065F46] sm:text-xl dark:text-[#34D399]">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#4A5D54] dark:text-[#8CA398]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#DCE7E1] bg-[#F8FAF9] px-3 py-1 font-mono text-xs text-[#091510] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4]"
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
                className="inline-flex items-center gap-2 rounded-full bg-[#052E24] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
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
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7E1] bg-white px-5 py-2.5 text-sm font-medium text-[#091510] transition-colors hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4] dark:hover:border-[#34D399]/50 dark:hover:bg-[#192B23] dark:hover:text-[#34D399]"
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
                className="inline-flex items-center gap-2 rounded-full bg-[#052E24] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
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
                className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-5 py-2.5 text-sm font-medium text-[#065F46] transition-colors hover:border-[#059669]/50 dark:border-[#165944] dark:bg-[#07261E] dark:text-[#6EE7B7]"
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
