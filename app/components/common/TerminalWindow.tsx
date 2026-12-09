"use client";

import { useEffect, useState } from "react";

interface TerminalWindowProps {
  lines: string[];
  title?: string;
  className?: string;
  /** If true, renders the last line with a blinking cursor */
  showCursor?: boolean;
  /** Enables natural one-time typing animation on first render */
  animateTyping?: boolean;
}

let hasCompletedTerminalTyping = false;

export default function TerminalWindow({
  lines,
  title = "terminal",
  className = "",
  showCursor = true,
  animateTyping = false,
}: TerminalWindowProps) {
  const shouldSkipAnimation =
    !animateTyping ||
    hasCompletedTerminalTyping ||
    (typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const [visibleLines, setVisibleLines] = useState<number>(() =>
    shouldSkipAnimation ? lines.length : 1
  );
  const [typedChars, setTypedChars] = useState<number>(() =>
    shouldSkipAnimation ? 999 : 0
  );

  useEffect(() => {
    if (shouldSkipAnimation) {
      return;
    }

    let currentLineIdx = 0;
    let currentCharIdx = 0;

    const timer = setInterval(() => {
      if (currentLineIdx >= lines.length) {
        hasCompletedTerminalTyping = true;
        clearInterval(timer);
        return;
      }

      const line = lines[currentLineIdx];
      // Type command lines character-by-character; reveal output lines smoothly whole
      if (line.startsWith("$") && currentCharIdx < line.length) {
        currentCharIdx += 2;
        setVisibleLines(currentLineIdx + 1);
        setTypedChars(currentCharIdx);
      } else {
        currentLineIdx += 1;
        currentCharIdx = 0;
        setVisibleLines(Math.min(lines.length, currentLineIdx + 1));
        setTypedChars(lines[currentLineIdx]?.startsWith("$") ? 0 : 999);
        if (currentLineIdx >= lines.length) {
          hasCompletedTerminalTyping = true;
          clearInterval(timer);
        }
      }
    }, 32);

    return () => clearInterval(timer);
  }, [lines, shouldSkipAnimation]);

  const renderedCount = Math.min(lines.length, visibleLines);

  return (
    <div
      className={`liquid-glass rounded-xl font-mono text-xs sm:text-sm max-w-full ${className}`}
      role="region"
      aria-label="Terminal window"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#102330]/90 border-b border-[#AAB7A6]/20">
        <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/35 flex-shrink-0" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/60 flex-shrink-0" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#F0EED9]/85 flex-shrink-0" aria-hidden="true" />
        <span className="ml-2 text-[#AAB7A6] text-xs truncate">{title}</span>
      </div>

      {/* Content */}
      <div className="p-3.5 sm:p-4 space-y-1 overflow-x-auto bg-[#091722]/75" aria-live="polite">
        {lines.slice(0, renderedCount).map((rawLine, i) => {
          const isActiveLine = i === renderedCount - 1;
          const line =
            isActiveLine && rawLine.startsWith("$")
              ? rawLine.slice(0, typedChars)
              : rawLine;
          const isLastShown = i === renderedCount - 1;

          return (
            <div key={i} className="leading-relaxed min-h-[1.5em]">
              {line.startsWith("$") ? (
                <span>
                  <span className="text-[#AAB7A6] font-bold">$</span>
                  <span className="text-[#F0EED9]">{line.slice(1)}</span>
                </span>
              ) : line.startsWith("#") ? (
                <span className="text-[#AAB7A6]/80">{line.slice(1).trim()}</span>
              ) : line.startsWith(">>") ? (
                <span className="text-[#F0EED9]">{line.slice(2).trim()}</span>
              ) : (
                <span className="text-[#AAB7A6]">{line}</span>
              )}
              {showCursor && isLastShown && <span className="terminal-cursor" aria-hidden="true" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
