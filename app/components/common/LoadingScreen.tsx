"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function LoadingScreen() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [variant, setVariant] = useState<"full" | "logo-only">(() =>
    pathname === "/" ? "full" : "logo-only"
  );
  const [shouldRender, setShouldRender] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [runId, setRunId] = useState(0);

  // Trigger appropriate loader when navigating to another page
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setVariant(pathname === "/" ? "full" : "logo-only");
    setIsExiting(false);
    setShouldRender(true);
    setRunId((n) => n + 1);
  }

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isFull = variant === "full";
    const exitDelay = prefersReduced ? (isFull ? 400 : 220) : isFull ? 1650 : 850;
    const unmountDelay = prefersReduced ? (isFull ? 650 : 400) : isFull ? 2050 : 1150;

    let exitTimer: ReturnType<typeof setTimeout>;
    let unmountTimer: ReturnType<typeof setTimeout>;

    const startFinishSequence = () => {
      exitTimer = setTimeout(() => {
        setIsExiting(true);
      }, exitDelay);

      unmountTimer = setTimeout(() => {
        setShouldRender(false);
      }, unmountDelay);
    };

    if (runId > 0 || document.readyState === "complete") {
      startFinishSequence();
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(unmountTimer);
      };
    }

    window.addEventListener("load", startFinishSequence, { once: true });
    const fallbackTimer = setTimeout(startFinishSequence, 600);

    return () => {
      window.removeEventListener("load", startFinishSequence);
      clearTimeout(fallbackTimer);
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, [runId, variant]);

  useEffect(() => {
    if (!shouldRender && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("mu:loader-done"));
    }
  }, [shouldRender]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      data-mu-loading-screen="true"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#091722] px-6 transition-opacity duration-300 ease-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {variant === "full" ? (
        /* Full Branding Loader for Home Page (/) */
        <div
          key={`full-${runId}`}
          className="relative flex flex-col items-center justify-center w-full max-w-md"
        >
          <div
            className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 mb-8"
            aria-hidden="true"
          >
            {/* Crosshair framing guides */}
            <svg
              viewBox="0 0 160 160"
              fill="none"
              className="absolute inset-0 w-full h-full mu-loader-guides"
            >
              <path
                d="M12 36 L12 12 L36 12"
                stroke="rgba(170, 183, 166, 0.25)"
                strokeWidth="1.2"
              />
              <path
                d="M124 12 L148 12 L148 36"
                stroke="rgba(170, 183, 166, 0.25)"
                strokeWidth="1.2"
              />
              <path
                d="M12 124 L12 148 L36 148"
                stroke="rgba(170, 183, 166, 0.25)"
                strokeWidth="1.2"
              />
              <path
                d="M124 148 L148 148 L148 124"
                stroke="rgba(170, 183, 166, 0.25)"
                strokeWidth="1.2"
              />
              <line x1="80" y1="6" x2="80" y2="18" stroke="rgba(170, 183, 166, 0.20)" strokeWidth="1" />
              <line x1="80" y1="142" x2="80" y2="154" stroke="rgba(170, 183, 166, 0.20)" strokeWidth="1" />
              <line x1="6" y1="80" x2="18" y2="80" stroke="rgba(170, 183, 166, 0.20)" strokeWidth="1" />
              <line x1="142" y1="80" x2="154" y2="80" stroke="rgba(170, 183, 166, 0.20)" strokeWidth="1" />
            </svg>

            {/* Animated MU Monogram */}
            <svg
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-24 h-24 sm:w-28 sm:h-28 overflow-visible"
            >
              <path
                d="M14 15 L41 38 L69 10 L69 22 L41 50 L24 35.5 L24 73 L14 83 Z"
                fill="#F0EED9"
                className="mu-loader-piece-m"
              />
              <path
                d="M59 38 L69 28 L69 62 L64 67 L59 62 Z"
                fill="#AAB7A6"
                className="mu-loader-piece-pillar"
              />
              <path
                d="M43 54 L53 44 L53 67 A11 11 0 0 0 75 67 L75 40 L85 30 L85 67 A21 21 0 0 1 43 67 Z"
                fill="#AAB7A6"
                className="mu-loader-piece-u"
              />
            </svg>
          </div>

          <div className="text-center space-y-2 mu-loader-brand">
            <p className="text-base sm:text-xl font-semibold tracking-[0.22em] text-[#F0EED9] uppercase">
              MUHAIMIN ISLAM UTSO
            </p>
            <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-[#AAB7A6] uppercase">
              FULL-STACK DEVELOPER
            </p>
          </div>

          <div className="w-48 sm:w-56 mt-7">
            <div className="h-[2px] w-full bg-[#AAB7A6]/20 overflow-hidden">
              <div className="h-full bg-[#F0EED9] mu-loader-progress" />
            </div>
          </div>
        </div>
      ) : (
        /* Logo-Only Geometric Animation for All Other Pages */
        <div
          key={`logo-${runId}`}
          className="flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-20 h-20 sm:w-24 sm:h-24 overflow-visible mu-loader-fast"
          >
            <path
              d="M14 15 L41 38 L69 10 L69 22 L41 50 L24 35.5 L24 73 L14 83 Z"
              fill="#F0EED9"
              className="mu-loader-piece-m"
            />
            <path
              d="M59 38 L69 28 L69 62 L64 67 L59 62 Z"
              fill="#AAB7A6"
              className="mu-loader-piece-pillar"
            />
            <path
              d="M43 54 L53 44 L53 67 A11 11 0 0 0 75 67 L75 40 L85 30 L85 67 A21 21 0 0 1 43 67 Z"
              fill="#AAB7A6"
              className="mu-loader-piece-u"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
