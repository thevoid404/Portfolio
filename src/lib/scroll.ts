import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null): void {
  activeLenis = instance;
}

export function scrollToSection(target: string | number, offset = -84): void {
  if (typeof window === "undefined") return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (typeof target === "number") {
    if (activeLenis && !prefersReduced) {
      activeLenis.scrollTo(target, { immediate: false });
    } else {
      window.scrollTo({
        top: target,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
    return;
  }

  const el = document.querySelector(target);
  if (!el) return;

  if (activeLenis && !prefersReduced) {
    activeLenis.scrollTo(el as HTMLElement, { offset });
  } else {
    const top = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY + offset
    );
    window.scrollTo({
      top,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }
}
