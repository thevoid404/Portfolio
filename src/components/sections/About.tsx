"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
} from "@/lib/scroll-choreography";
import { siteConfig, techSkills } from "@/config/site-data";
import { TechIcon } from "@/components/icons/TechIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="about-heading"
    >
      <SectionDivider />
      <div className="section-padding section-container">
        <SectionHeading
          label="ABOUT"
          title={siteConfig.about.headline}
          titleClassName="text-2xl sm:text-3xl lg:text-4xl max-w-2xl leading-tight"
          description="Software engineering grounded in empathy, systems thinking, and solving real user friction."
        />

        <div className="plane-perspective grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Story Card: The Perspective */}
          <article className="plane-card bento-card col-span-1 rounded-2xl p-6 sm:p-8 md:col-span-7">
            <h3
              id="about-heading"
              className="mb-5 text-lg font-semibold text-[#091510] dark:text-[#ECF5F0]"
            >
              The perspective
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-[#4A5D54] sm:text-base dark:text-[#8CA398]">
              {siteConfig.about.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Right Card: Metadata, Beyond the Screen & Availability */}
          <div className="plane-card bento-card col-span-1 flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-5">
            <div className="grid grid-cols-2 gap-4 border-b border-[#DCE7E1] pb-5 dark:border-[#1E3229]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#4A5D54] dark:text-[#8CA398]">
                  Based in
                </p>
                <p className="mt-1 text-sm font-semibold text-[#091510] sm:text-base dark:text-[#ECF5F0]">
                  {siteConfig.location}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#4A5D54] dark:text-[#8CA398]">
                  Languages
                </p>
                <p className="mt-1 text-sm font-semibold text-[#091510] sm:text-base dark:text-[#ECF5F0]">
                  {siteConfig.about.languages}
                </p>
              </div>
            </div>

            <div className="space-y-3 py-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#4A5D54] dark:text-[#8CA398]">
                Beyond the screen
              </p>
              <div className="space-y-2.5">
                {siteConfig.about.beyondScreen.map((item) => (
                  <div key={item.title}>
                    <span className="text-sm font-semibold text-[#091510] dark:text-[#ECF5F0]">
                      {item.title}
                    </span>
                    <p className="text-xs text-[#4A5D54] dark:text-[#8CA398]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#DCE7E1] pt-4 dark:border-[#1E3229]">
              <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 dark:border-[#294338] dark:bg-[#16241E] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.08)]">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-[#10B981]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-[#065F46] dark:text-[#6EE7B7]">
                    {siteConfig.about.availability.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#065F46]/90 dark:text-[#8CA398]">
                  {siteConfig.about.availability.detail}
                </p>
              </div>
            </div>
          </div>

          {/* Tech Stack Block */}
          <div className="plane-card bento-card col-span-1 rounded-2xl p-6 sm:p-8 md:col-span-12">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#091510] dark:text-[#ECF5F0]">
                  Tech Stack
                </h3>
                <p className="mt-1 text-sm text-[#4A5D54] dark:text-[#8CA398]">
                  Tools I work with day to day.
                </p>
              </div>
            </div>
            <div className="tech-grid grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {techSkills.map((skill) => (
                <div key={skill.id}>
                  <TechIcon skill={skill} />
                </div>
              ))}
            </div>
          </div>

          {/* What I Build Block */}
          <div className="plane-card bento-card col-span-1 rounded-2xl p-6 sm:p-8 md:col-span-12">
            <h3 className="text-lg font-semibold tracking-tight text-[#091510] dark:text-[#ECF5F0]">
              What I build
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Full-stack web apps with Next.js, NestJS & PostgreSQL",
                  desc: "Production web applications built with strict TypeScript, modular architecture, and reliable data layers.",
                },
                {
                  title: "AI agent workflows with LangGraph & structured validation",
                  desc: "Reliable agent systems with dependable tool calling, clear multi-step workflows, and live monitoring.",
                },
                {
                  title: "Real-time backends using Socket.io, Redis & Docker",
                  desc: "Event-driven real-time services with fast caching, containerized setups, and solid APIs.",
                },
                {
                  title: "Clean, responsive interfaces with thoughtful motion",
                  desc: "Polished, accessible user experiences crafted with Tailwind CSS and fluid, performant GSAP animation.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-[#DCE7E1] bg-[#F8FAF9] p-4 transition-colors duration-200 hover:border-[#059669]/50 sm:p-5 dark:border-[#294338] dark:bg-[#16241E] dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.08)] dark:hover:border-[#34D399]/45 dark:hover:bg-[#1B2D25]"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-[#091510] dark:text-[#ECF5F0]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
