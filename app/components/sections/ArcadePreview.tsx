import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/app/components/common/ScrollReveal";
import GameCard from "@/app/components/common/GameCard";

const games = [
  {
    id: "dino",
    title: "Chrome Dino Runner",
    description:
      "The classic T-Rex runner. Jump over cyber obstacles, duck under flying drones, and beat your distance high score.",
    emoji: "🦖",
  },
  {
    id: "snake",
    title: "Snake Classic",
    description:
      "The retro arcade Snake game with selectable speeds. Eat food, grow longer, and avoid colliding with boundaries or yourself.",
    emoji: "🐍",
  },
  {
    id: "memory",
    title: "Memory Match",
    description:
      "A card-matching memory game featuring tech stack icons. Flip pairs, test your recall, and minimize moves.",
    emoji: "🃏",
  },
  {
    id: "adventure",
    title: "Platform Adventure",
    description:
      "A 2D platformer with 3 levels built with Phaser 3. Jump across platforms, defeat enemies, and collect power-ups.",
    emoji: "🏃",
  },
];

export default function ArcadePreview() {
  return (
    <section className="py-14 sm:py-20 bg-[#091722]" aria-labelledby="arcade-preview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[#AAB7A6] text-xs uppercase tracking-widest mb-3">
              <span aria-hidden="true">{"// "}</span>mini-game arcade
            </p>
            <h2
              id="arcade-preview-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F0EED9]"
            >
              Take a Break &amp; Play
            </h2>
            <p className="text-[#AAB7A6] mt-2">
              Four fully playable games built directly into this portfolio.
            </p>
          </div>
          <Link
            href="/arcade"
            className="group min-h-[44px] inline-flex items-center gap-2 text-sm text-[#F0EED9] hover:text-[#AAB7A6] active:text-[#AAB7A6] transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-lg flex-shrink-0"
          >
            Open Arcade
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        {/* Staggered Liquid Glass Game Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game, idx) => (
            <ScrollReveal key={game.id} delay={idx * 75} className="h-full min-w-0">
              <GameCard {...game} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
