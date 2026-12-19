import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  align?: "left" | "center";
  inverted?: boolean;
};

export function SectionHeading({
  label,
  title,
  description,
  className,
  titleClassName,
  align = "left",
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "section-heading-reveal mb-10 max-w-2xl sm:mb-12",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "section-heading-curtain section-label mb-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em]",
          inverted
            ? "text-[#34D399]"
            : "text-[#065F46] dark:text-[#34D399]"
        )}
      >
        {label}
      </p>
      <h2
        className={cn(
          "section-heading-curtain text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]",
          inverted
            ? "text-white dark:text-[#ECF5F0]"
            : "text-[#091510] dark:text-[#ECF5F0]",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "section-heading-curtain mt-3.5 text-base leading-relaxed sm:text-[17px]",
            inverted
              ? "text-[#A7C4B8] dark:text-[#8CA398]"
              : "text-[#4A5D54] dark:text-[#8CA398]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
