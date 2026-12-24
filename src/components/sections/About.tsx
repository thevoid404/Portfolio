"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
} from "@/lib/scroll-choreography";
import { siteConfig } from "@/config/site-data";
import { SectionDivider } from "@/components/ui/SectionDivider";

const offScreenTags = ["DIY & Making", "Photography", "Cinema & Series"];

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
      <div className="section-padding section-container plane-perspective">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Frameless Subtle 1px Portrait */}
          <div className="plane-card flex justify-center lg:col-span-5 lg:justify-start">
            <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#091510]/[0.09] bg-[#ECF2EF] shadow-[0_14px_34px_-14px_rgba(5,46,36,0.16)]">
              <Image
                src={siteConfig.profile.image}
                alt={siteConfig.profile.alt}
                fill
                priority
                sizes="(max-width: 1024px) 360px, 360px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Personal Story, Off Screen & Currently */}
          <div className="section-heading-reveal lg:col-span-7">
            <p className="section-heading-curtain font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#065F46]">
              ABOUT
            </p>
            <h2
              id="about-heading"
              className="section-heading-curtain mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#091510] sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15]"
            >
              {siteConfig.about.headline}
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.72] text-[#4A5D54] sm:text-[16px]">
              {siteConfig.about.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Effortless Off Screen Strip */}
            <div className="mt-6 border-t border-[#DCE7E1] pt-5">
              <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5D7369]">
                Off screen
              </p>

              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <div className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-[#1D352B]">
                  {offScreenTags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span className="text-[#9EB5AA]" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                <p className="inline-flex items-center gap-1.5 text-[13px] italic text-[#4A5D54]">
                  <span>For glorious purpose.</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[15px] w-[15px] shrink-0 text-[#065F46] opacity-85"
                    aria-hidden="true"
                  >
                    <path d="M6.5 20.5C2.2 15.5 2.2 7.5 7.2 2.2C5.0 7.8 5.4 13.8 9.2 17.8Q12 18.8 14.8 17.8C18.6 13.8 19.0 7.8 16.8 2.2C21.8 7.5 21.8 15.5 17.5 20.5Q12 19.2 6.5 20.5Z" />
                  </svg>
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-1 border-t border-[#DCE7E1] pt-4 sm:flex-row sm:items-baseline sm:gap-3">
                <span className="shrink-0 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#065F46]">
                  Currently
                </span>
                <p className="text-xs leading-relaxed text-[#4A5D54] sm:text-[13px]">
                  {siteConfig.about.currently}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
