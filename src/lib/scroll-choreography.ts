import { gsap, ScrollTrigger } from "@/lib/gsap-config";

/**
 * Scrubbed 1px architectural hairline divider at the start of a section.
 * Draws left-to-right scrolling down, retracts cleanly scrolling up.
 */
export function animateSectionDivider(section: HTMLElement): void {
  const line = section.querySelector<HTMLElement>(".section-divider-line");
  if (!line) return;

  gsap.fromTo(
    line,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: line,
        start: "top 92%",
        end: "top 45%",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    }
  );
}

/**
 * Crisp heading curtain reveal (`clipPath: inset(0 0 100% 0) -> 0`)
 * that replays cleanly on every downward pass and stays sharp while reading or scrolling up.
 */
export function animateHeadingCurtain(section: HTMLElement): void {
  const heading = section.querySelector<HTMLElement>(".section-heading-reveal");
  if (!heading) return;
  const targets = heading.querySelectorAll<HTMLElement>(".section-heading-curtain");
  if (targets.length === 0) return;

  gsap.fromTo(
    targets,
    { clipPath: "inset(0 0 100% 0)", y: 18 },
    {
      clipPath: "inset(0 0 0% 0)",
      y: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: "power3.out",
      scrollTrigger: {
        trigger: heading,
        start: "top 90%",
        toggleActions: "play none none reset",
        invalidateOnRefresh: true,
      },
    }
  );
}

/**
 * Refined bidirectional 3D plane settle (no cheesy zoom scaling).
 * Scrubs from `top 96%` to `top 62%` so cards are 100% sharp and solid while reading.
 */
export function animatePlaneSettle(cards: Element[]): void {
  cards.forEach((card) => {
    gsap.fromTo(
      card,
      {
        y: 36,
        rotateX: 5,
        opacity: 0.25,
        transformPerspective: 1200,
      },
      {
        y: 0,
        rotateX: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top 96%",
          end: "top 62%",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      }
    );
  });
}

/**
 * Continuous bidirectional counter-parallax inside overflow-hidden image frames.
 */
export function animateImageParallax(images: Element[]): void {
  images.forEach((img) => {
    const parent = img.parentElement;
    if (!parent) return;

    gsap.fromTo(
      img,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: parent,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
  });
}

/**
 * Bidirectional viewport-center spotlight toggle via `data-spotlight="active"`
 * with zero React re-renders.
 */
export function bindCenterSpotlight(cards: Element[]): void {
  cards.forEach((card) => {
    const setActive = (active: boolean) => {
      if (active) {
        card.setAttribute("data-spotlight", "active");
      } else {
        card.removeAttribute("data-spotlight");
      }
    };

    ScrollTrigger.create({
      trigger: card,
      start: "top 62%",
      end: "bottom 38%",
      onEnter: () => setActive(true),
      onLeave: () => setActive(false),
      onEnterBack: () => setActive(true),
      onLeaveBack: () => setActive(false),
    });
  });
}
