"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap-config";
import {
  animateSectionDivider,
  animateHeadingCurtain,
  animatePlaneSettle,
  animateImageParallax,
} from "@/lib/scroll-choreography";
import { siteConfig } from "@/config/site-data";
import { ProfileImage } from "@/components/ui/ProfileImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Profile() {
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
        animateImageParallax(
          Array.from(section.querySelectorAll(".profile-parallax-img"))
        );
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const { profile } = siteConfig;

  return (
    <section
      id="profile"
      ref={sectionRef}
      className="relative z-10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="profile-heading"
    >
      <SectionDivider />
      <div className="section-padding section-container">
        <SectionHeading
          label="PROFILE"
          title="Meet the developer behind the work"
          description="Building clean web applications, practical AI tools, and dependable backends."
        />

        <div className="plane-perspective grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="plane-card mx-auto w-full max-w-sm lg:col-span-5 lg:mx-0 lg:max-w-none">
            <ProfileImage priority className="w-full" />
            <p className="mt-3 text-center font-mono text-xs text-[#4A5D54] lg:text-left dark:text-[#8CA398]">
              {profile.tagline}
            </p>
          </div>

          <div className="plane-card space-y-6 lg:col-span-7">
            <div>
              <h3
                id="profile-heading"
                className="text-2xl font-semibold tracking-tight text-[#091510] sm:text-3xl dark:text-[#ECF5F0]"
              >
                {siteConfig.name}
              </h3>
              <p className="mt-1.5 text-lg font-medium text-[#065F46] dark:text-[#34D399]">
                {siteConfig.title}
              </p>
              <p className="mt-1 text-sm text-[#4A5D54] dark:text-[#8CA398]">
                Co-Founder at{" "}
                <span className="font-medium text-[#091510] dark:text-[#ECF5F0]">
                  Aria
                </span>{" "}
                &amp;{" "}
                <span className="font-medium text-[#091510] dark:text-[#ECF5F0]">
                  Nexus Studio
                </span>
              </p>
            </div>

            <p className="max-w-[56ch] text-base leading-relaxed text-[#4A5D54] dark:text-[#8CA398]">
              {profile.bio}
            </p>

            <ul className="flex flex-wrap gap-2">
              {profile.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-xs text-[#065F46] dark:border-[#165944] dark:bg-[#07261E]/80 dark:text-[#6EE7B7]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ResumeButton variant="primary" />
              <MagneticButton href="#work" variant="secondary" className="px-5 py-2.5">
                Selected Work
              </MagneticButton>
              <MagneticButton href="#contact" variant="ghost" className="px-4 py-2.5">
                Get in touch →
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
