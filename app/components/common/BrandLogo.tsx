import React from "react";

export interface BrandLogoProps {
  variant?: "mark" | "horizontal";
  theme?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  subtitle?: string;
  className?: string;
}

const sizeMap = {
  sm: { icon: 28, title: "text-xs sm:text-sm", sub: "text-[9px]" },
  md: { icon: 34, title: "text-sm sm:text-base", sub: "text-[10px]" },
  lg: { icon: 44, title: "text-base sm:text-lg", sub: "text-xs" },
};

/**
 * Geometric MU monogram faithfully reconstructed from Muhaimin Islam Utso's
 * personal brand mark: angular warm-cream M interlocking with muted-sage U.
 */
export function MuMonogramSvg({
  size = 36,
  theme = "dark",
  className = "",
}: {
  size?: number;
  theme?: "dark" | "light";
  className?: string;
}) {
  const creamFill = theme === "dark" ? "#F0EED9" : "#091722";
  const sageFill = theme === "dark" ? "#AAB7A6" : "#4E6258";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* M — Warm Cream angular structure with bottom-left bevel & rising right arm */}
      <path
        d="M14 15 L41 38 L69 10 L69 22 L41 50 L24 35.5 L24 73 L14 83 Z"
        fill={creamFill}
      />

      {/* U Center Vertical Pillar — Muted Sage */}
      <path
        d="M59 38 L69 28 L69 62 L64 67 L59 62 Z"
        fill={sageFill}
      />

      {/* U Outer Curve & Right Stem — Muted Sage */}
      <path
        d="M43 54 L53 44 L53 67 A11 11 0 0 0 75 67 L75 40 L85 30 L85 67 A21 21 0 0 1 43 67 Z"
        fill={sageFill}
      />
    </svg>
  );
}

export default function BrandLogo({
  variant = "mark",
  theme = "dark",
  size = "md",
  subtitle,
  className = "",
}: BrandLogoProps) {
  const dims = sizeMap[size];
  const primaryText = theme === "dark" ? "text-[#F0EED9]" : "text-[#091722]";
  const secondaryText = theme === "dark" ? "text-[#AAB7A6]" : "text-[#4E6258]";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <MuMonogramSvg size={dims.icon} theme={theme} className="flex-shrink-0" />
      {variant === "horizontal" && (
        <div className="flex flex-col leading-none min-w-0">
          <span
            className={`font-sans font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase ${dims.title} ${primaryText}`}
          >
            MUHAIMIN ISLAM UTSO
          </span>
          {subtitle && (
            <span
              className={`font-mono tracking-[0.14em] sm:tracking-[0.18em] uppercase mt-1 ${dims.sub} ${secondaryText}`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
