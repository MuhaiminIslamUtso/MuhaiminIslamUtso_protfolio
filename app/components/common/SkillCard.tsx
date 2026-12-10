"use client";

import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";

interface SkillCardProps {
  name: string;
}

export default function SkillCard({ name }: SkillCardProps) {
  return (
    <LiquidGlassSurface className="group h-full min-h-[68px] sm:min-h-[76px] flex items-center justify-center px-2 py-3 sm:px-3 sm:py-3.5 rounded-xl min-w-0">
      <span className="text-[11px] sm:text-xs md:text-[13px] font-semibold text-[#F0EED9] text-center leading-snug break-words">
        {name}
      </span>
    </LiquidGlassSurface>
  );
}
