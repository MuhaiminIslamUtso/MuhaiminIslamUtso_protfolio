"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { GameStorage } from "@/app/lib/storage";
import { RotateCcw, Trophy, Clock, Award } from "lucide-react";

type Difficulty = "easy" | "medium" | "hard";

interface CardItem {
  id: number;
  name: string;
  icon: string;
}

const ALL_CARDS: Omit<CardItem, "id">[] = [
  { name: "JavaScript", icon: "JS" },
  { name: "TypeScript", icon: "TS" },
  { name: "React", icon: "⚛" },
  { name: "Node.js", icon: "Node" },
  { name: "C#", icon: "C#" },
  { name: "Python", icon: "Py" },
  { name: "SQL", icon: "SQL" },
  { name: "Git", icon: "Git" },
];

const DIFFICULTY_PAIRS: Record<Difficulty, number> = {
  easy: 4,
  medium: 6,
  hard: 8,
};

function generateDeck(difficulty: Difficulty): CardItem[] {
  const pairCount = DIFFICULTY_PAIRS[difficulty];
  const selected = ALL_CARDS.slice(0, pairCount);

  const deck: CardItem[] = [];
  selected.forEach((card, idx) => {
    deck.push({ ...card, id: idx * 2 });
    deck.push({ ...card, id: idx * 2 + 1 });
  });

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}

export default function MemoryGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [cards, setCards] = useState<CardItem[]>(() => generateDeck("medium"));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedNames, setMatchedNames] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [bestMoves, setBestMoves] = useState<number>(() => {
    const m = GameStorage.getMemoryBestMoves("medium");
    return m === Infinity ? 0 : m;
  });
  const [bestTime, setBestTime] = useState<number>(() => {
    const t = GameStorage.getMemoryBestTime("medium");
    return t === Infinity ? 0 : t;
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const setupGame = useCallback(() => {
    setCards(generateDeck(difficulty));
    setFlippedIndices([]);
    setMatchedNames([]);
    setMoves(0);
    setTime(0);
    setIsActive(false);
    setIsWon(false);

    if (timerRef.current) clearInterval(timerRef.current);
  }, [difficulty]);

  const handleDifficultyChange = (d: Difficulty) => {
    setDifficulty(d);
    setCards(generateDeck(d));
    setFlippedIndices([]);
    setMatchedNames([]);
    setMoves(0);
    setTime(0);
    setIsActive(false);
    setIsWon(false);

    const savedMoves = GameStorage.getMemoryBestMoves(d);
    const savedTime = GameStorage.getMemoryBestTime(d);
    setBestMoves(savedMoves === Infinity ? 0 : savedMoves);
    setBestTime(savedTime === Infinity ? 0 : savedTime);

    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    if (isActive && !isWon) {
      timerRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isWon]);

  const handleCardClick = (index: number) => {
    if (!isActive && !isWon) {
      setIsActive(true);
    }

    if (
      flippedIndices.length >= 2 ||
      flippedIndices.includes(index) ||
      matchedNames.includes(cards[index].name) ||
      isWon
    ) {
      return;
    }

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);

      const firstCard = cards[nextFlipped[0]];
      const secondCard = cards[nextFlipped[1]];

      if (firstCard.name === secondCard.name) {
        const nextMatched = [...matchedNames, firstCard.name];
        setMatchedNames(nextMatched);
        setFlippedIndices([]);

        if (nextMatched.length === DIFFICULTY_PAIRS[difficulty]) {
          setIsWon(true);
          setIsActive(false);

          const finalMoves = moves + 1;
          const finalTime = time;

          if (bestMoves === 0 || finalMoves < bestMoves) {
            setBestMoves(finalMoves);
            GameStorage.setMemoryBestMoves(difficulty, finalMoves);
          }

          if (bestTime === 0 || finalTime < bestTime) {
            setBestTime(finalTime);
            GameStorage.setMemoryBestTime(difficulty, finalTime);
          }
        }
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
        }, 900);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto w-full bg-[#142A38] border border-[#AAB7A6]/20 rounded-2xl p-4 sm:p-6">
      <div className="w-full flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-[#F0EED9]">Tech Memory Match</h3>
          <p className="text-xs text-[#AAB7A6] font-mono">Find matching technology pairs</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-[#102330] border border-[#AAB7A6]/20 px-3 py-1.5 rounded-lg text-center flex items-center gap-2">
            <Clock size={16} className="text-[#AAB7A6]" />
            <div>
              <span className="text-[10px] font-mono text-[#AAB7A6] block uppercase">Time</span>
              <span className="text-sm font-bold text-[#F0EED9] font-mono">{formatTime(time)}</span>
            </div>
          </div>
          <div className="bg-[#102330] border border-[#AAB7A6]/20 px-3 py-1.5 rounded-lg text-center">
            <span className="text-[10px] font-mono text-[#AAB7A6] block uppercase">Moves</span>
            <span className="text-sm font-bold text-[#F0EED9] font-mono">{moves}</span>
          </div>
          {bestMoves > 0 && (
            <div className="bg-[#102330] border border-[#AAB7A6]/20 px-3 py-1.5 rounded-lg text-center flex items-center gap-1.5">
              <Trophy size={14} className="text-[#AAB7A6]" />
              <div>
                <span className="text-[10px] font-mono text-[#AAB7A6] block uppercase">Best</span>
                <span className="text-xs font-bold text-[#F0EED9] font-mono">
                  {bestMoves}m / {formatTime(bestTime)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#AAB7A6]/20">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-[#AAB7A6]">Pairs:</span>
          <div className="flex flex-wrap gap-1">
            {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
              <button
                key={d}
                onClick={() => handleDifficultyChange(d)}
                className={`min-h-[44px] px-3 py-2 rounded-lg text-[11px] sm:text-xs font-mono uppercase transition-colors ${
                  difficulty === d
                    ? "bg-[#F0EED9] text-[#091722] font-bold"
                    : "bg-[#102330] text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9]"
                }`}
              >
                {d} ({DIFFICULTY_PAIRS[d]})
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={setupGame}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#102330] border border-[#AAB7A6]/20 text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] rounded-lg text-xs font-mono transition-colors"
        >
          <RotateCcw size={12} />
          Reset
        </button>
      </div>

      <div
        className={`w-full grid gap-2 sm:gap-3 ${
          difficulty === "easy"
            ? "grid-cols-4 max-w-md"
            : difficulty === "medium"
            ? "grid-cols-3 sm:grid-cols-4 max-w-lg"
            : "grid-cols-4 max-w-xl"
        }`}
      >
        {cards.map((card, idx) => {
          const isFlipped = flippedIndices.includes(idx);
          const isMatched = matchedNames.includes(card.name);

          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(idx)}
              disabled={isMatched || isFlipped}
              aria-label={`Card ${idx + 1}: ${isFlipped || isMatched ? card.name : "Hidden"}`}
              className={`aspect-square relative rounded-xl border transition-all duration-300 transform perspective-1000 ${
                isMatched
                  ? "border-[#F0EED9] bg-[#F0EED9]/12 cursor-default"
                  : isFlipped
                  ? "border-[#F0EED9] bg-[#102330] scale-95"
                  : "border-[#AAB7A6]/20 bg-[#102330] hover:border-[#F0EED9]/50 hover:bg-[#193445] active:scale-95"
              }`}
            >
              {isFlipped || isMatched ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-1 sm:p-2">
                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-[#F0EED9] flex items-center justify-center text-[#091722] font-bold text-xs sm:text-sm font-mono mb-0.5 sm:mb-1">
                    {card.icon}
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-mono text-[#F0EED9] font-medium truncate max-w-full">
                    {card.name}
                  </span>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-lg bg-[#091722] border border-[#AAB7A6]/20 flex items-center justify-center font-mono text-xs text-[#AAB7A6]">
                    ?
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {isWon && (
        <div className="w-full mt-6 p-6 bg-[#102330] border border-[#F0EED9]/45 rounded-xl text-center space-y-3 animate-fade-in">
          <div className="flex items-center justify-center gap-2 text-xl font-bold text-[#F0EED9]">
            <Award size={24} />
            Congratulations! You Won!
          </div>
          <p className="text-sm text-[#AAB7A6]">
            Solved in <span className="font-bold text-[#F0EED9]">{moves} moves</span> and{" "}
            <span className="font-bold text-[#F0EED9]">{formatTime(time)}</span>.
          </p>
          <button
            onClick={setupGame}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] transition-colors text-sm font-semibold"
          >
            <RotateCcw size={16} />
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
