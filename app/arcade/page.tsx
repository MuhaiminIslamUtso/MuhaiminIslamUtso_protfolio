"use client";

import { useState, useEffect } from "react";
import MainLayout from "@/app/components/layout/MainLayout";
import DinoGame from "@/app/games/dino/DinoGame";
import SnakeGame from "@/app/games/snake/SnakeGame";
import MemoryGame from "@/app/games/memory/MemoryGame";
import AdventureGame from "@/app/games/adventure/AdventureGame";
import { Gamepad2 } from "lucide-react";

type GameTab = "dino" | "snake" | "memory" | "adventure";

export default function ArcadePage() {
  const [activeGame, setActiveGame] = useState<GameTab>("dino");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "") as GameTab;
      if (
        hash === "dino" ||
        hash === "snake" ||
        hash === "memory" ||
        hash === "adventure"
      ) {
        setActiveGame(hash);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleSelectGame = (game: GameTab) => {
    setActiveGame(game);
    window.location.hash = game;
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#102330] border border-[#AAB7A6]/25 rounded-full mb-4">
            <Gamepad2 size={15} className="text-[#F0EED9]" />
            <span className="font-mono text-xs text-[#F0EED9] uppercase tracking-wider">
              Interactive Arcade
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#F0EED9] mb-4">
            Developer Mini-Games
          </h1>
          <p className="text-[#AAB7A6] text-sm sm:text-lg leading-relaxed">
            Take a break from looking through code. Enjoy four complete, custom-built
            mini-games with local score persistence.
          </p>
        </div>

        {/* Game Switcher Tabs - Order: Dino, Snake, Memory, Platformer */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
          <button
            onClick={() => handleSelectGame("dino")}
            className={`liquid-btn min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeGame === "dino"
                ? "bg-[#F0EED9] text-[#091722] font-semibold border border-[#F0EED9]"
                : "bg-[#142A38]/70 backdrop-blur-md text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] border border-[#AAB7A6]/20"
            }`}
          >
            <span role="img" aria-hidden="true">🦖</span>
            <span>Chrome Dino</span>
          </button>

          <button
            onClick={() => handleSelectGame("snake")}
            className={`liquid-btn min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeGame === "snake"
                ? "bg-[#F0EED9] text-[#091722] font-semibold border border-[#F0EED9]"
                : "bg-[#142A38]/70 backdrop-blur-md text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] border border-[#AAB7A6]/20"
            }`}
          >
            <span role="img" aria-hidden="true">🐍</span>
            <span>Snake Classic</span>
          </button>

          <button
            onClick={() => handleSelectGame("memory")}
            className={`liquid-btn min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeGame === "memory"
                ? "bg-[#F0EED9] text-[#091722] font-semibold border border-[#F0EED9]"
                : "bg-[#142A38]/70 backdrop-blur-md text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] border border-[#AAB7A6]/20"
            }`}
          >
            <span role="img" aria-hidden="true">🃏</span>
            <span>Memory Match</span>
          </button>

          <button
            onClick={() => handleSelectGame("adventure")}
            className={`liquid-btn min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeGame === "adventure"
                ? "bg-[#F0EED9] text-[#091722] font-semibold border border-[#F0EED9]"
                : "bg-[#142A38]/70 backdrop-blur-md text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] border border-[#AAB7A6]/20"
            }`}
          >
            <span role="img" aria-hidden="true">🏃</span>
            <span>Platform Adventure</span>
          </button>
        </div>

        {/* Active Game Area */}
        <div className="mb-16">
          {activeGame === "dino" && <DinoGame />}
          {activeGame === "snake" && <SnakeGame />}
          {activeGame === "memory" && <MemoryGame />}
          {activeGame === "adventure" && <AdventureGame />}
        </div>

        {/* Game Feature Cards / Rules Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-[#AAB7A6]/20">
          <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F0EED9] mb-2">
              <span className="text-xl">🦖</span>
              Chrome Dino Runner
            </div>
            <p className="text-xs text-[#AAB7A6] leading-relaxed mb-3">
              T-Rex side-scrolling runner with accelerating speeds, jumping over cyber
              cacti, ducking under flying drones, and Web Audio SFX.
            </p>
            <div className="font-mono text-[11px] text-[#F0EED9]">
              Space / Up / Down / Touch
            </div>
          </div>

          <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F0EED9] mb-2">
              <span className="text-xl">🐍</span>
              Snake Classic
            </div>
            <p className="text-xs text-[#AAB7A6] leading-relaxed mb-3">
              Grid-based game loop with multiple difficulties, food generation with empty
              cell validation, high score persistence, and suicide-lock prevention.
            </p>
            <div className="font-mono text-[11px] text-[#F0EED9]">
              WASD / Arrow Keys / On-screen D-Pad
            </div>
          </div>

          <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F0EED9] mb-2">
              <span className="text-xl">🃏</span>
              Tech Memory Match
            </div>
            <p className="text-xs text-[#AAB7A6] leading-relaxed mb-3">
              Pure React &amp; TypeScript state machine with live timer, move counter,
              difficulty-scaling card pairs, and LocalStorage records.
            </p>
            <div className="font-mono text-[11px] text-[#F0EED9]">
              Mouse Click / Touch / Keyboard
            </div>
          </div>

          <div className="bg-[#142A38] border border-[#AAB7A6]/20 rounded-xl p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F0EED9] mb-2">
              <span className="text-xl">🏃</span>
              Platform Adventure
            </div>
            <p className="text-xs text-[#AAB7A6] leading-relaxed mb-3">
              Phaser 3 Arcade physics with 3 distinct progressive levels:
              Beginner Village, Skill Forest, and Project City with collectibles and hazards.
            </p>
            <div className="font-mono text-[11px] text-[#F0EED9]">
              Arrow Keys / Space / Mobile buttons
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
