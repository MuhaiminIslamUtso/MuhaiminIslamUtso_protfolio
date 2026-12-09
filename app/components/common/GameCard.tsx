"use client";

import Link from "next/link";
import { Gamepad2, ArrowRight } from "lucide-react";
import LiquidGlassSurface from "@/app/components/common/LiquidGlassSurface";

interface GameCardProps {
  id: string;
  title: string;
  description: string;
  emoji?: string;
  color?: string;
}

export default function GameCard({
  id,
  title,
  description,
  emoji = "🎮",
  color = "text-[#F0EED9]",
}: GameCardProps) {
  return (
    <LiquidGlassSurface
      as="article"
      className="group flex flex-col h-full rounded-2xl p-6 min-w-0"
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-[#102330]/85 border border-[#AAB7A6]/20 flex items-center justify-center mb-4 text-2xl transition-transform duration-200 group-hover:scale-105">
        <span role="img" aria-hidden="true">{emoji}</span>
      </div>

      <h3 className={`text-lg font-semibold mb-2 ${color} transition-colors`}>
        {title}
      </h3>

      <p className="text-sm text-[#AAB7A6] leading-relaxed mb-5 flex-1">
        {description}
      </p>

      <Link
        href={`/arcade#${id}`}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg"
      >
        <Gamepad2 size={15} />
        Play Now
        <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </LiquidGlassSurface>
  );
}
