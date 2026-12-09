import ScrollReveal from "@/app/components/common/ScrollReveal";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={`${centered ? "text-center" : ""} ${className}`}>
      {label && (
        <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
          <span aria-hidden="true">{"// "}</span>
          {label}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F0EED9] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#AAB7A6] text-base sm:text-lg leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
