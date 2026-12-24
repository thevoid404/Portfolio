import { siteConfig } from "@/config/site-data";
import { cn } from "@/lib/utils";

type ResumeButtonProps = {
  className?: string;
  variant?: "primary" | "outline";
};

export function ResumeButton({
  className,
  variant = "outline",
}: ResumeButtonProps) {
  const { resume } = siteConfig;

  const styles = {
    primary:
      "border border-[#0A4536] bg-[#052E24] text-white shadow-[0_6px_18px_-4px_rgba(5,46,36,0.28)] hover:bg-[#084234]",
    outline:
      "border border-[#DCE7E1] bg-white text-[#1D352B] hover:border-[#065F46]/45 hover:bg-[#F2F7F4] hover:text-[#052E24]",
  };

  return (
    <a
      href={resume.file}
      download
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200",
        styles[variant],
        className
      )}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path
          d="M12 3v12m0 0l4-4m-4 4L8 11M4 15v2a2 2 0 002 2h12a2 2 0 002-2v-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {resume.label}
    </a>
  );
}
