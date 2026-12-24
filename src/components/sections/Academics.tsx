"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
} from "@/lib/scroll-choreography";
import { siteConfig } from "@/config/site-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function Academics() {
  const sectionRef = useRef<HTMLElement>(null);
  const { academics } = siteConfig;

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
      id="education"
      ref={sectionRef}
      className="relative z-10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="academics-heading"
    >
      <div id="academics" className="sr-only" aria-hidden="true" />
      <SectionDivider />
      <div className="section-padding section-container">
        <SectionHeading
          label="EDUCATION"
          title="Academic background"
          description="Computer Science & Engineering at Southeast University."
        />

        <div className="plane-perspective">
          <article className="plane-card rounded-2xl border border-[#DCE7E1] bg-white p-6 transition-colors duration-200 hover:border-[#065F46]/45 sm:p-8 lg:p-10">
            <p className="font-mono text-xs uppercase tracking-wider text-[#065F46]">
              {academics.program}
            </p>
            <h3
              id="academics-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#091510] sm:text-3xl"
            >
              {academics.university}{" "}
              <span className="font-normal text-[#4A5D54]">
                · {academics.faculty}
              </span>
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#DCE7E1] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#5D7369]">
                  Status
                </p>
                <p className="mt-1 text-base font-semibold text-[#091510]">
                  {academics.status}
                </p>
              </div>
              <div className="sm:border-l sm:border-[#DCE7E1] sm:pl-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#5D7369]">
                  CGPA
                </p>
                <p className="mt-1 text-base font-semibold text-[#065F46]">
                  {academics.cgpa}
                </p>
              </div>
              <div className="sm:border-l sm:border-[#DCE7E1] sm:pl-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#5D7369]">
                  Campus
                </p>
                <p className="mt-1 text-base font-semibold text-[#091510]">
                  {academics.location}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
