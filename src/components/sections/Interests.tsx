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

/** Edge AI: Geometric microchip with subtle breathing core & moving emerald pin signals */
function ChipMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Chip Pins (Base Forest Green) */}
      <g stroke="#065F46" strokeWidth="1.5" strokeLinecap="round" opacity="0.55">
        {/* Top */}
        <path d="M29 10v10M40 10v10M51 10v10" />
        {/* Bottom */}
        <path d="M29 60v10M40 60v10M51 60v10" />
        {/* Left */}
        <path d="M10 29h10M10 40h10M10 51h10" />
        {/* Right */}
        <path d="M60 29h10M60 40h10M60 51h10" />
      </g>

      {/* Animated Emerald Signal Pulses Gliding Along Pins */}
      <g stroke="#10B981" strokeWidth="2" strokeLinecap="round">
        <path d="M29 10v10M51 60v10" className="svg-chip-signal" />
        <path d="M10 40h10M60 29h10" className="svg-chip-signal-alt" />
        <path d="M40 60v10M60 51h10" className="svg-chip-signal-slow" />
      </g>

      {/* Outer Microchip Package */}
      <rect
        x="21"
        y="21"
        width="38"
        height="38"
        rx="7"
        fill="#F8FAF9"
        stroke="#065F46"
        strokeWidth="1.75"
      />

      {/* Inner Circuit Frame */}
      <rect
        x="28"
        y="28"
        width="24"
        height="24"
        rx="4"
        stroke="#065F46"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
        opacity="0.5"
      />

      {/* Subtle Breathing Core Die */}
      <rect
        x="33.5"
        y="33.5"
        width="13"
        height="13"
        rx="2.5"
        fill="#ECF5F0"
        stroke="#10B981"
        strokeWidth="1.6"
        className="svg-chip-core"
      />
      <circle cx="40" cy="40" r="2.2" fill="#065F46" />
    </svg>
  );
}

/** Federated Learning: Decentralized hub with pulsing perimeter nodes & traveling data signals */
function ConstellationMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle Outer Orbit Ring */}
      <circle
        cx="40"
        cy="40"
        r="27"
        stroke="#065F46"
        strokeWidth="1.2"
        strokeDasharray="3.5 4"
        opacity="0.32"
        className="svg-orbit-spin"
      />

      {/* Static Spokes */}
      <g stroke="#065F46" strokeWidth="1.3" opacity="0.35">
        <path d="M40 13L40 40" />
        <path d="M65.5 31.5L40 40" />
        <path d="M56 62L40 40" />
        <path d="M24 62L40 40" />
        <path d="M14.5 31.5L40 40" />
      </g>

      {/* Moving Emerald Data Signals Traveling Between Outer Nodes & Center */}
      <g stroke="#10B981" strokeWidth="1.9" strokeLinecap="round">
        <path d="M40 15L40 36" className="svg-data-flow" />
        <path d="M63.5 32.2L43.5 38.8" className="svg-data-flow-alt" />
        <path d="M54.5 60L42.5 43.5" className="svg-data-flow" />
        <path d="M25.5 60L37.5 43.5" className="svg-data-flow-alt" />
        <path d="M16.5 32.2L36.5 38.8" className="svg-data-flow" />
      </g>

      {/* Perimeter Client Nodes (Soft Staggered Pulse) */}
      <circle cx="40" cy="13" r="3.4" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.6" />
      <circle cx="40" cy="13" r="1.6" fill="#10B981" className="svg-node-pulse" />

      <circle cx="65.5" cy="31.5" r="3.4" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.6" />
      <circle cx="65.5" cy="31.5" r="1.6" fill="#10B981" className="svg-node-pulse-delay-1" />

      <circle cx="56" cy="62" r="3.4" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.6" />
      <circle cx="56" cy="62" r="1.6" fill="#10B981" className="svg-node-pulse-delay-2" />

      <circle cx="24" cy="62" r="3.4" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.6" />
      <circle cx="24" cy="62" r="1.6" fill="#10B981" className="svg-node-pulse-delay-1" />

      <circle cx="14.5" cy="31.5" r="3.4" fill="#FFFFFF" stroke="#065F46" strokeWidth="1.6" />
      <circle cx="14.5" cy="31.5" r="1.6" fill="#10B981" className="svg-node-pulse-delay-2" />

      {/* Central Aggregator Hub */}
      <circle
        cx="40"
        cy="40"
        r="7"
        fill="#ECF5F0"
        stroke="#065F46"
        strokeWidth="1.8"
      />
      <circle cx="40" cy="40" r="2.8" fill="#065F46" />
    </svg>
  );
}

/** Embedded Systems: Minimalist articulated robotic arm with gentle sweeping joint & vision radar pulse */
function EmbeddedMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Grounded Base Platform */}
      <path
        d="M17 65h38"
        stroke="#065F46"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect
        x="25"
        y="58"
        width="22"
        height="7"
        rx="2"
        fill="#ECF5F0"
        stroke="#065F46"
        strokeWidth="1.6"
      />

      {/* Lower Support Link */}
      <path
        d="M36 58L27 40"
        stroke="#065F46"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="36" cy="58" r="3.2" fill="#065F46" />

      {/* Upper Articulated Arm + Vision Sensor Head (Smooth ±6deg Sweep Around Elbow (27, 40)) */}
      <g className="svg-arm-sweep">
        <path
          d="M27 40L48 25"
          stroke="#065F46"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Gripper / Vision Sensor Head */}
        <path
          d="M48 25l6-3M48 25l4 5"
          stroke="#065F46"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Subtle Radiating Sensor Radar Rings */}
        <circle
          cx="55"
          cy="23"
          r="5"
          stroke="#10B981"
          strokeWidth="1.4"
          className="svg-radar-ring"
        />
        <circle
          cx="55"
          cy="23"
          r="5"
          stroke="#10B981"
          strokeWidth="1.2"
          className="svg-radar-ring-delay"
        />

        {/* Vision Sensor Core Dot */}
        <circle
          cx="55"
          cy="23"
          r="3.2"
          fill="#ECF5F0"
          stroke="#065F46"
          strokeWidth="1.5"
        />
        <circle cx="55" cy="23" r="1.5" fill="#10B981" />

        {/* Wrist Joint */}
        <circle
          cx="48"
          cy="25"
          r="2.8"
          fill="#FFFFFF"
          stroke="#065F46"
          strokeWidth="1.6"
        />
      </g>

      {/* Elbow Pivot Joint */}
      <circle
        cx="27"
        cy="40"
        r="3.6"
        fill="#FFFFFF"
        stroke="#065F46"
        strokeWidth="1.8"
      />
      <circle cx="27" cy="40" r="1.4" fill="#10B981" />
    </svg>
  );
}

function renderResearchMotif(motif: ResearchFrontier["motif"]) {
  const baseClass = "my-5 h-20 w-20 shrink-0";

  if (motif === "chip") return <ChipMotif className={baseClass} />;
  if (motif === "constellation") return <ConstellationMotif className={baseClass} />;
  return <EmbeddedMotif className={baseClass} />;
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

        {/* Tier 1: Centered Research Frontiers with Larger Animated SVGs */}
        <div
          id="interests-heading"
          className="plane-perspective grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {interests.frontiers.map((frontier) => (
            <article
              key={frontier.id}
              className="research-card plane-card group relative flex flex-col items-center overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-7 text-center ring-1 ring-inset ring-transparent transition-[border-color,box-shadow] duration-300 hover:border-[#065F46]/45 data-[spotlight=active]:border-[#065F46]/70 data-[spotlight=active]:ring-[#065F46]/25 data-[spotlight=active]:shadow-[0_10px_28px_-12px_rgba(5,46,36,0.12)] sm:p-8"
            >
              <span className="inline-flex items-center rounded-full border border-[#DCE7E1] bg-[#ECF5F0] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#065F46]">
                {frontier.status}
              </span>

              {renderResearchMotif(frontier.motif)}

              <h3 className="font-sans text-[19px] font-semibold tracking-[-0.02em] text-[#091510] transition-colors group-hover:text-[#065F46]">
                {frontier.title}
              </h3>

              <p className="mt-2.5 max-w-[30ch] text-[14px] leading-[1.6] text-[#4A5D54]">
                {frontier.summary}
              </p>
            </article>
          ))}
        </div>

        {/* Tier 2: Active Engineering Craft */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#065F46]"
              aria-hidden="true"
            />
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#065F46]">
              Active Engineering Craft
            </h3>
          </div>

          <div className="plane-perspective grid grid-cols-1 gap-5 md:grid-cols-3">
            {interests.crafts.map((craft) => (
              <article
                key={craft.id}
                className="research-card plane-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-5 ring-1 ring-inset ring-transparent transition-[border-color,box-shadow] duration-300 hover:border-[#065F46]/45 data-[spotlight=active]:border-[#065F46]/70 data-[spotlight=active]:ring-[#065F46]/25 data-[spotlight=active]:shadow-[0_10px_28px_-12px_rgba(5,46,36,0.12)]"
              >
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#065F46]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#065F46]"
                      aria-hidden="true"
                    />
                    <span>{craft.status}</span>
                  </div>

                  <h4 className="mt-2.5 text-base font-semibold tracking-tight text-[#091510] transition-colors group-hover:text-[#065F46]">
                    {craft.title}
                  </h4>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D54]">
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
