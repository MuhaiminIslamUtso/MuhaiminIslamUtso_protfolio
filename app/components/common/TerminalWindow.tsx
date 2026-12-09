"use client";

interface TerminalWindowProps {
  lines: string[];
  title?: string;
  className?: string;
  /** If true, renders the last line with a blinking cursor */
  showCursor?: boolean;
}

export default function TerminalWindow({
  lines,
  title = "terminal",
  className = "",
  showCursor = true,
}: TerminalWindowProps) {
  return (
    <div
      className={`bg-[#102330] border border-[#AAB7A6]/20 rounded-xl overflow-hidden font-mono text-xs sm:text-sm max-w-full ${className}`}
      role="region"
      aria-label="Terminal window"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#142A38] border-b border-[#AAB7A6]/20">
        <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/35 flex-shrink-0" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#AAB7A6]/60 flex-shrink-0" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#F0EED9]/85 flex-shrink-0" aria-hidden="true" />
        <span className="ml-2 text-[#AAB7A6] text-xs truncate">{title}</span>
      </div>

      {/* Content */}
      <div className="p-3.5 sm:p-4 space-y-1 overflow-x-auto" aria-live="polite">
        {lines.map((line, i) => {
          const isLast = i === lines.length - 1;
          return (
            <div key={i} className="leading-relaxed">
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
              {showCursor && isLast && <span className="terminal-cursor" aria-hidden="true" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
