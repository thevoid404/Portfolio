"use client";

import { useRef, type ReactNode, type MouseEvent, type RefObject } from "react";
import { gsap } from "@/lib/gsap-config";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
};

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  variant = "primary",
  ariaLabel,
  type = "button",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = buttonRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * 0.22,
      y: y * 0.22,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(inner, {
      x: x * 0.1,
      y: y * 0.1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const el = buttonRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    gsap.to([el, inner], {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const variants = {
    primary:
      "bg-[#052E24] text-white hover:bg-[#084032] dark:border dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]",
    secondary:
      "border border-[#DCE7E1] bg-white text-[#091510] hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#263E34] dark:bg-[#13201A] dark:text-[#DCECE4] dark:hover:border-[#34D399]/50 dark:hover:bg-[#192B23] dark:hover:text-[#34D399]",
    ghost:
      "text-[#4A5D54] hover:text-[#065F46] dark:text-[#8CA398] dark:hover:text-[#34D399]",
  };

  const sharedClass = cn(
    "relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200",
    variants[variant],
    className
  );

  const content = (
    <span ref={innerRef} className="relative z-10 flex items-center gap-2">
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        ref={buttonRef as unknown as RefObject<HTMLAnchorElement>}
        href={href}
        className={sharedClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as unknown as RefObject<HTMLButtonElement>}
      type={type}
      className={sharedClass}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
