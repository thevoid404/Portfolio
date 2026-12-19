"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap-config";
import { siteConfig } from "@/config/site-data";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 140;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(`#${id}`);
            return;
          }
        }
      }
      if (scrollY < 200) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener("scroll", handleScrollSpy);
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
      { y: 0, opacity: 1, duration: 0.45, ease: "power2.out", clearProps: "transform,opacity" }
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
        "pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 transition-all duration-200 ease-out",
        scrolled ? "pt-2.5" : "pt-4"
      )}
    >
      {/* Defined Floating Capsule → Semi-Transparent Frosted Glass on Scroll */}
      <div
        className={cn(
          "pointer-events-auto flex items-center justify-between rounded-full border transition-all duration-300 ease-out",
          scrolled
            ? "w-full max-w-[820px] border-[#B8CEC4]/90 bg-white/68 px-4 py-2 shadow-[0_10px_32px_-10px_rgba(5,46,36,0.16),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-[#284438] dark:bg-[#08100C]/68 dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.12),0_12px_36px_-10px_rgba(0,0,0,0.88)]"
            : "w-full max-w-[1280px] border-[#C2D4CC] bg-white/95 px-5 py-2.5 shadow-[0_6px_24px_-10px_rgba(5,46,36,0.12),0_1px_2px_rgba(5,46,36,0.06)] sm:px-6 dark:border-[#284438] dark:bg-[#0B120F]/95 dark:shadow-[inset_0_1px_0_0_rgba(167,243,208,0.12),0_10px_30px_-10px_rgba(0,0,0,0.85)]"
        )}
      >
        {/* Brand / Logo */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#091510] dark:text-[#ECF5F0]"
          aria-label="Ashraf Uddin Anas - Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE7E1] bg-[#ECFDF5] font-mono text-xs font-bold text-[#065F46] transition-colors duration-200 group-hover:border-[#059669]/50 dark:border-[#165944] dark:bg-[#07261E] dark:text-[#34D399]">
            A
          </span>
          <span className="font-sans text-sm font-medium tracking-tight text-[#091510] dark:text-[#ECF5F0]">
            Anas
          </span>
        </a>

        {/* Desktop Nav Links (4 Clean Links) */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {siteConfig.nav.map((item) => {
            const isActive = activeSection === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 font-sans text-xs transition-colors duration-200",
                  isActive
                    ? "bg-[#ECFDF5] font-semibold text-[#065F46] dark:bg-[#07261E] dark:text-[#34D399]"
                    : "font-medium text-[#4A5D54] hover:bg-[#F1F6F3] hover:text-[#091510] dark:text-[#8CA398] dark:hover:bg-[#101B16] dark:hover:text-[#ECF5F0]"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Theme Toggle & CTA Button */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#052E24] px-4 py-2 font-sans text-xs font-medium text-white transition-colors duration-200 hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#07261E] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DCE7E1] bg-white transition-colors dark:border-[#1A2B23] dark:bg-[#0C1310]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
            <div className="flex w-3.5 flex-col gap-1">
              <span
                className={cn(
                  "h-0.5 w-full bg-[#091510] transition-transform duration-200 dark:bg-[#ECF5F0]",
                  menuOpen && "translate-y-[6px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full bg-[#091510] transition-opacity duration-200 dark:bg-[#ECF5F0]",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-full bg-[#091510] transition-transform duration-200 dark:bg-[#ECF5F0]",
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
          "pointer-events-auto fixed inset-x-4 z-50 mx-auto flex max-w-[420px] flex-col gap-4 rounded-2xl border border-[#DCE7E1] bg-white/95 p-5 backdrop-blur-md transition-[opacity,transform] duration-200 md:hidden dark:border-[#243B31] dark:bg-[#0F1814]/95",
          scrolled ? "top-[64px]" : "top-[72px]",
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
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#091510] transition-colors hover:bg-[#ECFDF5] hover:text-[#065F46] dark:text-[#ECF5F0] dark:hover:bg-[#07261E] dark:hover:text-[#34D399]"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="border-t border-[#DCE7E1] pt-3.5 dark:border-[#1A2B23]">
          <a
            href="#contact"
            className="flex w-full items-center justify-center rounded-full bg-[#052E24] py-2.5 font-sans text-sm font-medium text-white transition-colors hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#07261E] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]"
            onClick={() => setMenuOpen(false)}
          >
            Get in touch →
          </a>
        </div>
      </div>
    </header>
  );
}
