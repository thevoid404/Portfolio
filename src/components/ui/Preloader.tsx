"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [mounted, setMounted] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const immediateTimer = setTimeout(() => {
        setMounted(false);
      }, 0);
      return () => clearTimeout(immediateTimer);
    }

    const holdDuration = 550;
    const exitDuration = 300;

    const holdTimer = setTimeout(() => {
      setIsExiting(true);
    }, holdDuration);

    const unmountTimer = setTimeout(() => {
      setMounted(false);
    }, holdDuration + exitDuration);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8FAF9] px-6 select-none transition-all duration-300 ease-out dark:bg-[#060A08] ${
        isExiting ? "pointer-events-none -translate-y-2 opacity-0" : "opacity-100"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader-content flex flex-col items-center text-center">
        <span className="font-sans text-xl font-semibold tracking-[0.22em] text-[#091510] sm:text-3xl md:text-4xl dark:text-[#ECF5F0]">
          ASHRAF UDDIN ANAS
        </span>
        <span className="mt-3 font-mono text-[11px] tracking-[0.48em] text-[#065F46] sm:text-xs dark:text-[#34D399]">
          PORTFOLIO
        </span>
      </div>
    </div>
  );
}
