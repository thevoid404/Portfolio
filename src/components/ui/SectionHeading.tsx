import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  label,
  title,
  description,
  className,
  titleClassName,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "section-heading-reveal mb-10 max-w-2xl sm:mb-12",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="section-heading-curtain section-label mb-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#065F46]">
        {label}
      </p>
      <h2
        className={cn(
          "section-heading-curtain text-3xl font-semibold tracking-tight text-[#091510] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="section-heading-curtain mt-3.5 text-base leading-relaxed text-[#4A5D54] sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
