"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
  bindCenterSpotlight,
} from "@/lib/scroll-choreography";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { cn } from "@/lib/utils";

type ExperienceItem = {
  id: string;
  name: string;
  role: string;
  company: string;
  badge: string;
  period: string;
  description: string;
  bullets: string[];
  liveUrl?: string;
  linkLabel?: string;
  kaggleUrl?: string;
  certificateUrl?: string;
  isCompetition?: boolean;
};

const experienceItems: ExperienceItem[] = [
  {
    id: "aria",
    name: "Aria",
    role: "Full-Stack & AI Engineer · Co-Founder",
    company: "AI Customer Support & Order Management Platform",
    badge: "Ongoing",
    period: "2026 — Present",
    description:
      "Building an AI support platform that handles customer inquiries and automates store orders from frontend to database.",
    bullets: [
      "Built multi-step AI agent workflows with LangGraph & dependable order verification",
      "Real-time bidirectional WebSocket event streams with Socket.io & Redis cache",
      "Containerized Docker microservices paired with relational PostgreSQL schemas",
    ],
    liveUrl: "https://aria-autonomous-agent-puce.vercel.app/",
    linkLabel: "Live Platform ↗",
  },
  {
    id: "nexus-studio",
    name: "Nexus Studio",
    role: "Frontend Engineer · Co-Founder",
    company: "Digital Product & Web Studio",
    badge: "Ongoing",
    period: "2026 — Present",
    description:
      "Designing and shipping high-craft modern web experiences for brands, startups, and high-performance products.",
    bullets: [
      "Frontend motion craft, responsive layouts & interactive design systems with GSAP",
      "Sub-second load times and 98+ Lighthouse performance scores across client builds",
      "Translating product identities into memorable, high-conversion digital platforms",
    ],
    liveUrl: "https://digital-agency-gamma-lac.vercel.app/",
    linkLabel: "Live Studio ↗",
  },
  {
    id: "react-datathon",
    name: "REACT 2026 Datathon",
    role: "4th Place Finalist",
    company: "IEEE SEU Student Branch · Temporal Fraud Detection",
    badge: "Competition · Research",
    period: "Sep 2026",
    description:
      "Placed 4th nationally in a temporal fraud detection datathon—predicting fraud probability from raw chronological payment streams with zero pre-built historical features.",
    bullets: [
      "Engineered strictly leakage-safe, past-only behavioral signals across customer, device, merchant, location, and entity-relationship patterns",
      "Built time-aware validation pipelines instead of random K-fold to prevent temporal and target leakage across sequential transactions",
      "Optimized calibrated probability rankings for PR-AUC (Average Precision) under severe ~1.5–2% fraud class imbalance",
    ],
    kaggleUrl:
      "https://www.kaggle.com/competitions/react-2026-datathon/leaderboard",
    certificateUrl:
      "https://www.linkedin.com/feed/update/urn:li:activity:7504212660033589248/",
    isCompetition: true,
  },
];

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateSectionDivider(section);
        animateHeadingCurtain(section);

        // Scrubbed vertical emerald progress rail (fills scrolling down, empties scrolling up)
        if (timeline) {
          const beam = timeline.querySelector<HTMLElement>(
            ".experience-progress-beam"
          );
          if (beam) {
            gsap.fromTo(
              beam,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: timeline,
                  start: "top 75%",
                  end: "bottom 75%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        }

        const cards = Array.from(
          section.querySelectorAll(".experience-card")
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
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="experience-heading"
    >
      <SectionDivider />
      <div className="section-padding section-container">
        <SectionHeading
          label="EXPERIENCE"
          title="Experience & Building"
          description="Ventures I’m actively building and competitive engineering work."
        />

        {/* Clean 2-Column Timeline Rhythm with Scrubbed Vertical Progress Rail */}
        <div ref={timelineRef} className="relative pl-5 sm:pl-6 md:pl-0">
          {/* Vertical Progress Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-[#DCE7E1] md:left-[23%] dark:bg-[#1E3229]"
          >
            <div className="experience-progress-beam h-full w-full origin-top bg-[#065F46] dark:bg-[#34D399]" />
          </div>

          <div
            id="experience-heading"
            className="divide-y divide-[#DCE7E1] border-t border-b border-[#DCE7E1] dark:divide-[#1E3229] dark:border-[#1E3229]"
          >
            {experienceItems.map((item) => (
              <div
                key={item.id}
                className="plane-perspective grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                {/* Left Column: Monospace Year / Period & Badge */}
                <div className="flex flex-wrap items-center gap-2.5 md:col-span-3 md:flex-col md:items-start md:gap-2.5 md:pt-1 md:pr-6">
                  <span className="font-mono text-xs font-medium tracking-wide text-[#091510] sm:text-sm dark:text-[#ECF5F0]">
                    {item.period}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium",
                      item.isCompetition
                        ? "border-amber-500/40 bg-amber-50 text-amber-800 dark:border-amber-400/35 dark:bg-amber-500/10 dark:text-amber-300"
                        : "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] dark:border-[#165944] dark:bg-[#07261E] dark:text-[#6EE7B7]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        item.isCompetition
                          ? "bg-amber-500 dark:bg-amber-400"
                          : "bg-[#10B981]"
                      )}
                      aria-hidden="true"
                    />
                    {item.badge}
                  </span>
                </div>

                {/* Right Column: Spotlight-Aware Role Card */}
                <article className="experience-card plane-card group relative overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-6 transition-colors duration-300 hover:border-[#059669]/50 data-[spotlight=active]:border-[#065F46] sm:p-7 md:col-span-9 dark:border-[#243B31] dark:bg-[#0F1814] dark:bg-gradient-to-b dark:from-[#131F1A] dark:to-[#0C1411] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.13),0_18px_42px_-16px_rgba(0,0,0,0.85)] dark:hover:border-[#34D399]/45 dark:data-[spotlight=active]:border-[#34D399]">
                  {/* Left Bidirectional Spotlight Accent Bar */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 bottom-4 left-0 w-[2px] origin-center scale-y-0 bg-[#065F46] opacity-0 transition-[transform,opacity] duration-300 group-data-[spotlight=active]:scale-y-100 group-data-[spotlight=active]:opacity-100 dark:bg-[#34D399]"
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE7E1] pb-4 dark:border-[#1E3229]">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-xl font-semibold tracking-tight text-[#091510] dark:text-[#ECF5F0]">
                          {item.name}
                        </h3>
                        <span className="text-[#4A5D54] dark:text-[#8CA398]">·</span>
                        <span className="text-sm font-medium text-[#065F46] dark:text-[#34D399]">
                          {item.role}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#4A5D54] dark:text-[#8CA398]">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#091510]/90 dark:text-[#ECF5F0]/85"
                      >
                        <span
                          className={cn(
                            "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                            item.isCompetition
                              ? "bg-amber-500 dark:bg-amber-400"
                              : "bg-[#10B981]"
                          )}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {(item.liveUrl || item.kaggleUrl || item.certificateUrl) && (
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#DCE7E1] pt-4 dark:border-[#1E3229]">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#052E24] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
                        >
                          {item.linkLabel || "Visit Live ↗"}
                        </a>
                      )}
                      {item.kaggleUrl && (
                        <a
                          href={item.kaggleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#052E24] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
                        >
                          Competition Leaderboard ↗
                        </a>
                      )}
                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7E1] bg-white px-4 py-1.5 text-xs font-medium text-[#091510] transition-colors hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4] dark:hover:border-[#34D399]/50 dark:hover:bg-[#192B23] dark:hover:text-[#34D399]"
                        >
                          Award Verification ↗
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
