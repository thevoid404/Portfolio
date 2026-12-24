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
    role: "Cofounder · Product & AI Engineer",
    company: "AI COMMERCE & SUPPORT PLATFORM",
    badge: "Ongoing",
    period: "Since 2026",
    description:
      "Building an AI operations desk for Bangladeshi online shops so owners stop spending their nights answering repetitive inbox messages and booking parcels manually.",
    bullets: [
      "Handles buyer messages, product photos, and Bangla voice notes across WhatsApp, Messenger, Instagram, and web storefronts from one inbox.",
      "Takes orders directly in chat, negotiates within store discount limits, checks live stock so prices are never guessed, and hands tricky cases to human staff.",
      "Screens buyer delivery history across Steadfast, Pathao, and RedX to flag risky orders before booking parcels automatically across five local couriers.",
    ],
    liveUrl: "https://www.ariadesk.app/",
    linkLabel: "Visit AriaDesk ↗",
  },
  {
    id: "nexus-studio",
    name: "Nexus Studio",
    role: "Cofounder · AI Systems Engineer",
    company: "APPLIED AI & SOFTWARE STUDIO",
    badge: "Ongoing",
    period: "Since 2026",
    description:
      "Running a small technical studio focused on custom AI agents and software for businesses that outgrow basic drag and drop tools like n8n or Make.",
    bullets: [
      "Main focus is designing complex AI agents and RAG systems for real business logic where standard visual workflow builders break down.",
      "Also takes on practical workflow automations, internal tools, and custom web, mobile, and SaaS builds tailored to how a team actually operates.",
      "Handles projects from early system planning to deployment, managed hosting, and ongoing maintenance so clients are not left figuring out the tech alone.",
    ],
    liveUrl: "https://nexus-studio-bd.vercel.app/",
    linkLabel: "Visit Nexus Studio ↗",
  },
  {
    id: "react-datathon",
    name: "REACT 2026 Datathon",
    role: "4th Place Finalist",
    company: "IEEE SEU Student Branch · Temporal Fraud Detection",
    badge: "Competition · Research",
    period: "Sep 2026",
    description:
      "Placed 4th nationally in a temporal fraud detection datathon, predicting fraud probability from raw chronological payment streams with no prebuilt historical features.",
    bullets: [
      "Engineered past only behavioral features across customer, device, merchant, location, and entity patterns without data leakage",
      "Built chronological validation splits instead of random K fold to prevent temporal and target leakage across sequential transactions",
      "Optimized calibrated probability rankings for PR AUC (Average Precision) under severe 1.5 to 2% fraud class imbalance",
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

        // Scrubbed vertical forest green progress rail (fills scrolling down, empties scrolling up)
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
          description="Projects I am actively building and competitive engineering work."
        />

        {/* Clean 2-Column Timeline Rhythm with Scrubbed Vertical Progress Rail */}
        <div ref={timelineRef} className="relative pl-5 sm:pl-6 md:pl-0">
          {/* Vertical Progress Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-[#DCE7E1] md:left-[23%]"
          >
            <div className="experience-progress-beam h-full w-full origin-top bg-[#065F46]" />
          </div>

          <div
            id="experience-heading"
            className="divide-y divide-[#DCE7E1] border-t border-b border-[#DCE7E1]"
          >
            {experienceItems.map((item) => (
              <div
                key={item.id}
                className="plane-perspective grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                {/* Left Column: Monospace Year / Period & Badge */}
                <div className="flex flex-wrap items-center gap-2.5 md:col-span-3 md:flex-col md:items-start md:gap-2.5 md:pt-1 md:pr-6">
                  <span className="font-mono text-xs font-medium tracking-wide text-[#091510] sm:text-sm">
                    {item.period}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium",
                      item.isCompetition
                        ? "border-[#F0DCA8] bg-[#FEF9EC] text-[#925E18]"
                        : "border-[#CFE0D8] bg-[#ECF5F0] text-[#052E24]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        item.isCompetition ? "bg-[#925E18]" : "bg-[#065F46]"
                      )}
                      aria-hidden="true"
                    />
                    {item.badge}
                  </span>
                </div>

                {/* Right Column: Spotlight-Aware Role Card */}
                <article className="experience-card plane-card group relative overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white p-6 transition-colors duration-300 hover:border-[#065F46]/45 data-[spotlight=active]:border-[#065F46] sm:p-7 md:col-span-9">
                  {/* Left Bidirectional Spotlight Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute top-4 bottom-4 left-0 w-[2px] origin-center scale-y-0 opacity-0 transition-[transform,opacity] duration-300 group-data-[spotlight=active]:scale-y-100 group-data-[spotlight=active]:opacity-100",
                      item.isCompetition ? "bg-[#925E18]" : "bg-[#065F46]"
                    )}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE7E1] pb-4">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-xl font-semibold tracking-tight text-[#091510]">
                          {item.name}
                        </h3>
                        <span className="text-[#5D7369]">·</span>
                        <span
                          className={cn(
                            "text-sm font-medium",
                            item.isCompetition
                              ? "text-[#925E18]"
                              : "text-[#065F46]"
                          )}
                        >
                          {item.role}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#5D7369]">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4A5D54]">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#091510]/90"
                      >
                        <span
                          className={cn(
                            "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                            item.isCompetition ? "bg-[#B57B22]" : "bg-[#065F46]"
                          )}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {(item.liveUrl || item.kaggleUrl || item.certificateUrl) && (
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#DCE7E1] pt-4">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#0A4536] bg-[#052E24] px-4 py-1.5 text-xs font-medium text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] transition-colors hover:bg-[#084234]"
                        >
                          {item.linkLabel || "Visit Live ↗"}
                        </a>
                      )}
                      {item.kaggleUrl && (
                        <a
                          href={item.kaggleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#0A4536] bg-[#052E24] px-4 py-1.5 text-xs font-medium text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] transition-colors hover:bg-[#084234]"
                        >
                          Competition Leaderboard ↗
                        </a>
                      )}
                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7E1] bg-white px-4 py-1.5 text-xs font-medium text-[#1D352B] transition-colors hover:border-[#065F46]/45 hover:bg-[#F2F7F4] hover:text-[#052E24]"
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
