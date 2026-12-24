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
        />

        <div className="plane-perspective grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Story Card: Background */}
          <article className="plane-card bento-card col-span-1 rounded-2xl p-6 sm:p-8 md:col-span-7">
            <h3
              id="about-heading"
              className="mb-5 text-lg font-semibold text-[#091510]"
            >
              Background
            </h3>
            <div className="space-y-4 text-sm leading-relaxed text-[#4A5D54] sm:text-base">
              {siteConfig.about.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Right Card: Metadata, Beyond the Screen & Currently */}
          <div className="plane-card bento-card col-span-1 flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-5">
            <div className="grid grid-cols-2 gap-4 border-b border-[#DCE7E1] pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5D7369]">
                  Based in
                </p>
                <p className="mt-1 text-sm font-semibold text-[#091510] sm:text-base">
                  {siteConfig.location}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5D7369]">
                  Languages
                </p>
                <p className="mt-1 text-sm font-semibold text-[#091510] sm:text-base">
                  {siteConfig.about.languages}
                </p>
              </div>
            </div>

            <div className="space-y-3 py-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5D7369]">
                Beyond the screen
              </p>
              <div className="space-y-2.5">
                {siteConfig.about.beyondScreen.map((item) => (
                  <div key={item.title}>
                    <span className="block text-sm font-semibold text-[#091510]">
                      {item.title}
                    </span>
                    {"hasCrownIcon" in item && item.hasCrownIcon ? (
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#4A5D54]">
                        <span>{item.description}</span>
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-[15px] w-[15px] shrink-0 text-[#065F46] opacity-85"
                          aria-hidden="true"
                        >
                          <path d="M6.5 20.5C2.2 15.5 2.2 7.5 7.2 2.2C5.0 7.8 5.4 13.8 9.2 17.8Q12 18.8 14.8 17.8C18.6 13.8 19.0 7.8 16.8 2.2C21.8 7.5 21.8 15.5 17.5 20.5Q12 19.2 6.5 20.5Z" />
                        </svg>
                      </p>
                    ) : (
                      <p className="text-xs text-[#4A5D54]">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto border-t border-[#DCE7E1] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5D7369]">
                Currently
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D54]">
                {siteConfig.about.currently}
              </p>
            </div>
          </div>

          {/* Tech Stack Block */}
          <div className="plane-card bento-card col-span-1 rounded-2xl p-6 sm:p-8 md:col-span-12">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#091510]">
                  Tech Stack
                </h3>
                <p className="mt-1 text-sm text-[#4A5D54]">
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
            <h3 className="text-lg font-semibold tracking-tight text-[#091510]">
              What I build
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Web apps with Next.js, NestJS & PostgreSQL",
                  desc: "Production web applications built with TypeScript, modular backend services, and clean database schemas.",
                },
                {
                  title: "AI agent workflows with LangGraph & validation",
                  desc: "Reliable agent systems with structured tool calling, clear multi step workflows, and execution tracing.",
                },
                {
                  title: "Live backends using Socket.io, Redis & Docker",
                  desc: "Event driven services with fast caching, containerized setups, and steady APIs.",
                },
                {
                  title: "Clean, responsive interfaces with smooth motion",
                  desc: "Accessible web interfaces built with Tailwind CSS and lightweight GSAP interactions.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-[#DCE7E1] bg-[#F8FAF9] p-4 transition-colors duration-200 hover:border-[#065F46]/45 sm:p-5"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#065F46]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-[#091510]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5D54]">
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
