"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap-config";
import { siteConfig } from "@/config/site-data";
import { cn } from "@/lib/utils";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.nav.map((item) =>
      item.href.replace("#", "")
    );

    const handleScrollSpy = () => {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (scrollY < 160) {
        setActiveSection("");
        return;
      }

      // Highlight Contact cleanly when reaching the bottom of the page
      if (scrollY + viewportH >= docH - 48) {
        setActiveSection("#contact");
        return;
      }

      const probeY = scrollY + Math.min(240, viewportH * 0.34);

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const top = rect.top + scrollY;
        const bottom = top + el.offsetHeight;
        if (probeY >= top - 40 && probeY < bottom - 40) {
          setActiveSection(`#${id}`);
          return;
        }
      }

      // Clear active pill when passing through untabbed sections
      // (Tech Stack, Education, Research) so Experience is never falsely highlighted
      setActiveSection("");
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("resize", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
      window.removeEventListener("resize", handleScrollSpy);
    };
  }, []);

  useEffect(() => {
    if (!headerRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.fromTo(
      headerRef.current,
      { y: -16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 transition-all duration-300 ease-out",
        scrolled ? "pt-2.5" : "pt-5"
      )}
    >
      {/* Wide Framing Navbar at Top -> Compact Frosted Glass Island on Scroll */}
      <div
        className={cn(
          "pointer-events-auto flex w-full items-center justify-between rounded-full border transition-all duration-300 ease-out",
          scrolled
            ? "max-w-[960px] border-[#BCD0C7] bg-white/72 px-5 py-2 shadow-[0_10px_32px_-10px_rgba(5,46,36,0.15)] backdrop-blur-md"
            : "max-w-[1300px] border-[#C6D8D0] bg-white/95 px-6 py-3 shadow-[0_6px_24px_-10px_rgba(5,46,36,0.11)] sm:px-7"
        )}
      >
        {/* Brand / Logo */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#091510]"
          aria-label="Ashraf Uddin Anas - Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CFE0D8] bg-[#ECF5F0] font-mono text-xs font-bold text-[#052E24] transition-colors duration-200 group-hover:border-[#065F46]/45">
            A
          </span>
          <span className="font-sans text-[15.5px] font-bold tracking-[-0.02em] text-[#091510]">
            Anas
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {siteConfig.nav.map((item) => {
            const isActive = activeSection === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 font-sans text-[14.5px] transition-colors duration-200",
                  isActive
                    ? "bg-[#ECF5F0] font-semibold text-[#052E24]"
                    : "font-medium text-[#4A5D54] hover:bg-[#F2F7F4] hover:text-[#091510]"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Primary CTA */}
        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-[#0A4536] bg-[#052E24] px-4.5 py-2 font-sans text-xs font-medium text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] transition-colors duration-200 hover:bg-[#084234]"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DCE7E1] bg-white transition-colors hover:border-[#065F46]/45"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
            <div className="flex w-3.5 flex-col gap-1">
              <span
                className={cn(
                  "h-0.5 w-full bg-[#091510] transition-transform duration-200",
                  menuOpen && "translate-y-[6px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full bg-[#091510] transition-opacity duration-200",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full bg-[#091510] transition-transform duration-200",
                  menuOpen && "-translate-y-[6px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Floating Dropdown Card */}
      <div
        className={cn(
          "pointer-events-auto fixed inset-x-4 z-50 mx-auto flex max-w-[420px] flex-col gap-4 rounded-2xl border border-[#C6D8D0] bg-white/95 p-5 shadow-[0_14px_36px_-12px_rgba(5,46,36,0.16)] backdrop-blur-md transition-[opacity,transform] duration-200 md:hidden",
          scrolled ? "top-[64px]" : "top-[78px]",
          menuOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col gap-1">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#091510] transition-colors hover:bg-[#ECF5F0] hover:text-[#052E24]"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="border-t border-[#DCE7E1] pt-3.5">
          <a
            href="#contact"
            className="flex w-full items-center justify-center rounded-full border border-[#0A4536] bg-[#052E24] py-2.5 font-sans text-sm font-medium text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] transition-colors hover:bg-[#084234]"
            onClick={() => setMenuOpen(false)}
          >
            Get in touch →
          </a>
        </div>
      </div>
    </header>
  );
}
