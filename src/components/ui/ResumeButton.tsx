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
      "bg-[#052E24] text-white hover:bg-[#084032] border border-transparent dark:border-[#165944] dark:bg-[#083025] dark:text-[#ECFDF5] dark:hover:bg-[#0B352A]",
    outline:
      "border border-[#DCE7E1] bg-white text-[#091510] hover:border-[#059669]/50 hover:text-[#065F46] dark:border-[#1A2B23] dark:bg-[#0C1310] dark:text-[#ECF5F0] dark:hover:border-[#10B981]/45 dark:hover:text-[#34D399]",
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
