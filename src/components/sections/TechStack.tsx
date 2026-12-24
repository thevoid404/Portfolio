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

type ServiceCard = {
  title: string;
  techLine: string;
  description: string;
};

const coreServices: ServiceCard[] = [
  {
    title: "Full-Stack Web & SaaS Development",
    techLine:
      "Basic to advanced web applications built with Next.js, React, NestJS & PostgreSQL",
    description:
      "Crafting end-to-end web apps, responsive platforms, and custom SaaS products from initial MVP to production-scale architectures with secure APIs and clean databases.",
  },
  {
    title: "AI Agents & Intelligent Workflows",
    techLine:
      "Autonomous agent systems and RAG pipelines using LangGraph, Python & LangChain",
    description:
      "Building multi-agent workflows, structured tool-calling systems, and conversational AI integrations that automate complex reasoning, decision-making, and data processing.",
  },
  {
    title: "Backend Systems & Workflow Automation",
    techLine:
      "High-performance services powered by Node.js, Socket.io, Redis & Docker",
    description:
      "Developing real-time event-driven backends, fast caching layers, webhook handlers, and background job pipelines to automate business operations and keep data synced smoothly.",
  },
  {
    title: "Deployment, Hosting & DevOps Solutions",
    techLine:
      "Domain configuration, VPS management, Docker containerization & SSL",
    description:
      "Setting up production environments, cloud/VPS hosting, automated CI/CD deployments, and domain mapping so your application remains fast, secure, and always online.",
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
          description="Tools I work with day to day and the services I deliver."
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

          {/* What I Build / Core Services Block */}
          <div className="plane-card bento-card rounded-2xl p-6 sm:p-8">
            <div className="mb-5">
              <h3 className="text-lg font-semibold tracking-tight text-[#091510]">
                What I Build
              </h3>
              <p className="mt-1 text-sm text-[#4A5D54]">
                Practical services from product architecture to live deployment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {coreServices.map((service) => (
                <article
                  key={service.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#DCE7E1] bg-[#F8FAF9] p-5 transition-colors duration-200 hover:border-[#065F46]/45 sm:p-6"
                >
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#065F46]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-[15.5px] font-semibold tracking-[-0.015em] text-[#091510]">
                      {service.title}
                    </h4>
                    <p className="mt-1 text-[13px] font-medium leading-snug text-[#065F46]">
                      {service.techLine}
                    </p>
                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#4A5D54]">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
