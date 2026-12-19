"use client";

import { useTheme } from "@/providers/ThemeProvider";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "group relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200",
        "border-[#DCE7E1] bg-white text-[#091510] hover:border-[#059669]/50 hover:text-[#065F46]",
        "dark:border-[#1A2B23] dark:bg-[#0C1310] dark:text-[#ECF5F0] dark:hover:border-[#10B981]/45 dark:hover:text-[#34D399]",
        className
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="sr-only">
        {isDark ? "Switch to light mode" : "Switch to dark mode"}
      </span>

      {/* Sun Icon (rendered when light) */}
      <svg
        className={cn(
          "h-4 w-4 transition-transform duration-200",
          isDark ? "hidden scale-0" : "block scale-100 text-[#065F46]"
        )}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>

      {/* Moon Icon (rendered when dark) */}
      <svg
        className={cn(
          "h-4 w-4 transition-transform duration-200",
          isDark ? "block scale-100 text-[#34D399]" : "hidden scale-0"
        )}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
  );
}
