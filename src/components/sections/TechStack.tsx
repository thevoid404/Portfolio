"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
} from "@/lib/scroll-choreography";
import { techSkills } from "@/config/site-data";
import { TechIcon } from "@/components/icons/TechIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";

const buildCapabilities = [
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
];

export function TechStack() {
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
      id="stack"
      ref={sectionRef}
      className="relative z-10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="stack-heading"
    >
      <SectionDivider />
      <div className="section-padding section-container">
        <SectionHeading
          label="CAPABILITIES"
          title="Tech Stack & What I Build"
          description="Tools I work with day to day and the systems I focus on shipping."
        />

        <div className="plane-perspective space-y-5">
          {/* Tech Stack Block */}
          <div className="plane-card bento-card rounded-2xl p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3
                  id="stack-heading"
                  className="text-lg font-semibold tracking-tight text-[#091510]"
                >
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
          <div className="plane-card bento-card rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight text-[#091510]">
              What I build
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {buildCapabilities.map((item) => (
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
