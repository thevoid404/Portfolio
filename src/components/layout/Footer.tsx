"use client";

import { siteConfig } from "@/config/site-data";
import { scrollToSection } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#DCE7E1] py-6 dark:border-[#1E3229]">
      <div className="section-padding section-container flex flex-col items-center justify-between gap-3 text-xs sm:flex-row">
        {/* Left: Identity & Location */}
        <p className="text-center font-mono text-[11px] text-[#4A5D54] sm:text-left dark:text-[#8CA398]">
          © 2026 Ashraf Uddin Ahmed Anas · Dhaka, BD
        </p>

        {/* Right: Single-Line Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[#4A5D54] dark:text-[#8CA398]">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#065F46] dark:hover:text-[#34D399]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#065F46] dark:hover:text-[#34D399]"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#065F46] dark:hover:text-[#34D399]"
          >
            X
          </a>
          <a
            href={`mailto:${siteConfig.emails.primary}`}
            className="transition-colors hover:text-[#065F46] dark:hover:text-[#34D399]"
          >
            {siteConfig.emails.primary}
          </a>
          <button
            type="button"
            onClick={() => scrollToSection(0)}
            className="group inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-[#065F46] transition-colors hover:text-[#052E24] dark:text-[#34D399] dark:hover:text-[#6EE7B7]"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <span
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
