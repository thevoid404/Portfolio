"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
  bindCenterSpotlight,
} from "@/lib/scroll-choreography";
import { siteConfig, type ResearchFrontier } from "@/config/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";

function ChipMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className}
      aria-hidden="true"
    >
      <rect x="13" y="13" width="22" height="22" rx="3" strokeWidth="1.4" />
      <rect x="19" y="19" width="10" height="10" rx="1" strokeWidth="1.2" />
      <path d="M6 18h7M6 24h7M6 30h7M35 18h7M35 24h7M35 30h7" />
      <path d="M18 6v7M24 6v7M30 6v7M18 35v7M24 35v7M30 35v7" />
    </svg>
  );
}

function ConstellationMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="16" strokeDasharray="3 3" opacity="0.45" />
      <path d="M24 8L37 18L33 34L15 34L11 18Z" opacity="0.45" />
      <path d="M24 8L24 24M37 18L24 24M33 34L24 24M15 34L24 24M11 18L24 24" />
      <circle cx="24" cy="24" r="2.8" fill="currentColor" />
      <circle cx="24" cy="8" r="2" fill="currentColor" />
      <circle cx="37" cy="18" r="2" fill="currentColor" />
      <circle cx="33" cy="34" r="2" fill="currentColor" />
      <circle cx="15" cy="34" r="2" fill="currentColor" />
      <circle cx="11" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}

function EmbeddedMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 40h24M18 40v-4h12v4" strokeWidth="1.4" />
      <path
        d="M24 36L18 24L30 14"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="11" r="5" strokeWidth="1.3" />
      <circle cx="34" cy="11" r="2" fill="currentColor" />
      <circle cx="24" cy="36" r="2.4" fill="currentColor" />
      <circle cx="18" cy="24" r="2" fill="currentColor" />
      <circle cx="30" cy="14" r="1.8" fill="currentColor" />
    </svg>
  );
}

function QuantumMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(-30 24 24)" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(30 24 24)" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(90 24 24)" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
    </svg>
  );
}

function renderCornerMotif(motif: ResearchFrontier["motif"]) {
  const baseClass =
    "pointer-events-none absolute top-5 right-5 h-12 w-12 text-[#065F46] opacity-15 transition-opacity duration-200 group-hover:opacity-30 group-data-[spotlight=active]:opacity-30 dark:text-[#34D399] dark:opacity-20 dark:group-hover:opacity-35 dark:group-data-[spotlight=active]:opacity-35";

  if (motif === "chip") return <ChipMotif className={baseClass} />;
  if (motif === "constellation") return <ConstellationMotif className={baseClass} />;
  if (motif === "embedded") return <EmbeddedMotif className={baseClass} />;
  return <QuantumMotif className={baseClass} />;
}

export function Interests() {
  const sectionRef = useRef<HTMLElement>(null);
  const { interests } = siteConfig;

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateSectionDivider(section);
        animateHeadingCurtain(section);

        const cards = Array.from(
          section.querySelectorAll(".research-card")
        );
        animatePlaneSettle(cards);
        bindCenterSpotlight(cards);
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="interests"
      ref={sectionRef}
      className="relative z-10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="interests-heading"
    >
      <SectionDivider />
      <div className="section-padding section-container">
        <SectionHeading
          label="RESEARCH & INTERESTS"
          title={interests.headline}
          description={interests.description}
        />

        {/* Tier 1: Research Frontiers */}
        <div
          id="interests-heading"
          className="plane-perspective grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {interests.frontiers.map((frontier) => (
            <article
              key={frontier.id}
              className="research-card plane-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-6 transition-colors duration-300 hover:border-[#059669]/50 data-[spotlight=active]:border-[#065F46] sm:p-7 dark:border-[#243B31] dark:bg-[#0F1814] dark:bg-gradient-to-b dark:from-[#131F1A] dark:to-[#0C1411] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.13),0_18px_42px_-16px_rgba(0,0,0,0.85)] dark:hover:border-[#34D399]/45 dark:data-[spotlight=active]:border-[#34D399]"
            >
              {/* Left Bidirectional Spotlight Accent Bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 left-0 w-[2px] origin-center scale-y-0 bg-[#065F46] opacity-0 transition-[transform,opacity] duration-300 group-data-[spotlight=active]:scale-y-100 group-data-[spotlight=active]:opacity-100 dark:bg-[#34D399]"
              />
              {renderCornerMotif(frontier.motif)}

              <div>
                <span className="inline-flex items-center rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-[#065F46] dark:border-[#165944] dark:bg-[#07261E] dark:text-[#6EE7B7]">
                  {frontier.status}
                </span>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#091510] transition-colors group-hover:text-[#065F46] dark:text-[#ECF5F0] dark:group-hover:text-[#34D399]">
                  {frontier.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
                  {frontier.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#DCE7E1] pt-4 dark:border-[#1E3229]">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#065F46] dark:text-[#34D399]">
                  Exploration
                </p>
                <p className="mt-1 text-xs italic leading-relaxed text-[#091510] dark:text-[#ECF5F0]/85">
                  “{frontier.centralQuestion}”
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: Active Engineering Craft */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#065F46] dark:text-[#34D399]">
              Active Engineering Craft
            </h3>
          </div>

          <div className="plane-perspective grid grid-cols-1 gap-5 md:grid-cols-3">
            {interests.crafts.map((craft) => (
              <article
                key={craft.id}
                className="research-card plane-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-5 transition-colors duration-300 hover:border-[#059669]/50 data-[spotlight=active]:border-[#065F46] dark:border-[#243B31] dark:bg-[#0F1814] dark:bg-gradient-to-b dark:from-[#131F1A] dark:to-[#0C1411] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.13),0_18px_42px_-16px_rgba(0,0,0,0.85)] dark:hover:border-[#34D399]/45 dark:data-[spotlight=active]:border-[#34D399]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 bottom-3.5 left-0 w-[2px] origin-center scale-y-0 bg-[#065F46] opacity-0 transition-[transform,opacity] duration-300 group-data-[spotlight=active]:scale-y-100 group-data-[spotlight=active]:opacity-100 dark:bg-[#34D399]"
                />
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#065F46] dark:text-[#34D399]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{craft.status}</span>
                  </div>

                  <h4 className="mt-2.5 text-base font-semibold tracking-tight text-[#091510] transition-colors group-hover:text-[#065F46] dark:text-[#ECF5F0] dark:group-hover:text-[#34D399]">
                    {craft.title}
                  </h4>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
                    {craft.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
