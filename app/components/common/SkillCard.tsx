"use client";

import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";

interface SkillCardProps {
  name: string;
  description?: string;
  icon?: string;
}

export default function SkillCard({ name, description, icon }: SkillCardProps) {
  return (
    <LiquidGlassSurface className="group flex items-start gap-3 p-4 rounded-xl min-w-0">
      {/* Icon badge */}
      <div
        className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#102330]/85 border border-[#AAB7A6]/25 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-hover:border-[#F0EED9]/45"
        aria-hidden="true"
      >
        <span className="font-mono text-[#F0EED9] text-xs font-bold leading-none">
          {icon ?? name.slice(0, 2).toUpperCase()}
        </span>
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#F0EED9] transition-colors">
          {name}
        </p>
        {description && (
          <p className="text-xs text-[#AAB7A6] mt-0.5 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </LiquidGlassSurface>
  );
}
