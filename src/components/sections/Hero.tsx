"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import { siteConfig } from "@/config/site-data";
import { HeroParticleField } from "@/components/ui/HeroParticleField";
import { scrollToSection } from "@/lib/scroll";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".hero-enter",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative z-10 flex min-h-[88vh] flex-col justify-between pt-28 pb-8 sm:pt-32 sm:pb-10"
      aria-label="Introduction"
    >
      <div className="section-padding section-container my-auto max-w-7xl pt-6 sm:pt-8 lg:pt-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Column: Static Anchor */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <div className="hero-enter mb-5 inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1.5 text-[#065F46] sm:mb-6 dark:border-[#165944] dark:bg-[#07261E]/80 dark:text-[#6EE7B7]">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium tracking-wide sm:text-xs">
                {siteConfig.hero.availabilityBadge}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="hero-enter text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.025em] text-[#091510] sm:text-[3.35rem] lg:text-[3.65rem] xl:text-[4.35rem] dark:text-[#ECF5F0]">
              {siteConfig.name}
            </h1>

            {/* Subheading */}
            <p className="hero-enter role-sheen mt-4 inline-block text-[1.25rem] font-medium leading-[1.3] tracking-[-0.015em] sm:mt-5 sm:text-[1.55rem] xl:text-[1.75rem]">
              {siteConfig.title}
            </p>

            {/* 2-Line Bio */}
            <p className="hero-enter mt-5 max-w-[48ch] text-[15.5px] leading-[1.7] text-[#4A5D54] sm:mt-6 sm:text-[16.5px] dark:text-[#8CA398]">
              {siteConfig.intro}
            </p>

            {/* Action Row */}
            <div className="hero-enter mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <button
                type="button"
                onClick={() => scrollToSection("#work")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#052E24] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
              >
                <span>View Selected Work</span>
                <span aria-hidden="true">↓</span>
              </button>

              {/* GitHub */}
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#DCE7E1] bg-white px-4 py-2.5 text-sm font-medium text-[#091510] transition-colors duration-200 hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4] dark:hover:border-[#34D399]/50 dark:hover:bg-[#192B23] dark:hover:text-[#34D399]"
              >
                <svg
                  className="h-[15px] w-[15px] shrink-0 text-[#4A5D54] transition-colors group-hover:text-[#065F46] dark:text-[#8CA398] dark:group-hover:text-[#34D399]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>GitHub</span>
              </a>

              {/* LinkedIn */}
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#DCE7E1] bg-white px-4 py-2.5 text-sm font-medium text-[#091510] transition-colors duration-200 hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4] dark:hover:border-[#34D399]/50 dark:hover:bg-[#192B23] dark:hover:text-[#34D399]"
              >
                <svg
                  className="h-[15px] w-[15px] shrink-0 text-[#4A5D54] transition-colors group-hover:text-[#065F46] dark:text-[#8CA398] dark:group-hover:text-[#34D399]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.emails.primary}`}
                className="group inline-flex items-center gap-2 rounded-full border border-[#DCE7E1] bg-white px-4 py-2.5 text-sm font-medium text-[#091510] transition-colors duration-200 hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4] dark:hover:border-[#34D399]/50 dark:hover:bg-[#192B23] dark:hover:text-[#34D399]"
              >
                <svg
                  className="h-[15px] w-[15px] shrink-0 text-[#4A5D54] transition-colors group-hover:text-[#065F46] dark:text-[#8CA398] dark:group-hover:text-[#34D399]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Magnetic Particle Morph Field */}
          <div className="hero-enter lg:col-span-5 lg:mt-10 lg:pl-8 xl:mt-12 xl:pl-12">
            <HeroParticleField />
          </div>
        </div>
      </div>

      {/* Bottom Completeness Frame */}
      <div className="section-padding section-container hero-enter max-w-7xl">
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE7E1] pt-4 dark:border-[#1E3229]">
          <button
            type="button"
            onClick={() => scrollToSection("#profile")}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#4A5D54] transition-colors hover:text-[#065F46] dark:text-[#8CA398] dark:hover:text-[#34D399]"
          >
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </button>
          <p className="font-mono text-xs text-[#4A5D54] dark:text-[#8CA398]">
            Dhaka, BD ·{" "}
            <a
              href={`mailto:${siteConfig.emails.primary}`}
              className="transition-colors hover:text-[#065F46] dark:hover:text-[#34D399]"
            >
              {siteConfig.emails.primary}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
