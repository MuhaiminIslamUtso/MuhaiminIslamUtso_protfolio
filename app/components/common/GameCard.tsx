import Link from "next/link";
import { Gamepad2, ArrowRight } from "lucide-react";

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
    <article className="group flex flex-col h-full bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6 transition-all duration-300 hover:border-[#F0EED9]/45 hover:-translate-y-0.5">
      {/* Icon */}
      <div className="w-12 h-12 rounded-lg bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center mb-4 text-2xl">
        <span role="img" aria-hidden="true">{emoji}</span>
      </div>

      <h3 className={`text-lg font-semibold mb-2 ${color} group-hover:text-[#F0EED9] transition-colors`}>
        {title}
      </h3>

      <p className="text-sm text-[#AAB7A6] leading-relaxed mb-5 flex-1">
        {description}
      </p>

      <Link
        href={`/arcade#${id}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#F0EED9] hover:text-[#AAB7A6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded"
      >
        <Gamepad2 size={15} />
        Play Now
        <ArrowRight size={14} />
      </Link>
    </article>
  );
}
