"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/app/data/navigation";
import BrandLogo from "@/app/components/common/BrandLogo";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Refs for sliding liquid-glass active indicator
  const navListRef = useRef<HTMLUListElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname.startsWith(href);
    },
    [pathname]
  );

  // Measure active link for smooth sliding glass pill
  const updateIndicator = useCallback(() => {
    const activeItem = navItems.find((item) => isActive(item.href));
    if (!activeItem) {
      setIndicator((prev) => ({ ...prev, ready: false }));
      return;
    }
    const el = itemRefs.current[activeItem.href];
    const container = navListRef.current;
    if (el && container) {
      const elRect = el.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      setIndicator({
        left: elRect.left - containerRect.left,
        width: elRect.width,
        ready: true,
      });
    }
  }, [isActive]);

  useEffect(() => {
    const rafId = requestAnimationFrame(updateIndicator);
    window.addEventListener("resize", updateIndicator);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator]);

  // Smooth RAF-throttled scroll tracking (navbar elevation + scroll progress bar)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          setScrolled(y > 16);
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    },
    [isOpen]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("mobile-nav-open");
    } else {
      document.body.classList.remove("mobile-nav-open");
    }
    return () => document.body.classList.remove("mobile-nav-open");
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-2.5 sm:pt-3 pointer-events-none">
        <nav
          className={`pointer-events-auto relative max-w-7xl mx-auto rounded-2xl transition-shadow duration-300 overflow-hidden liquid-glass-nav ${
            scrolled
              ? "shadow-[inset_0_1px_0_rgba(240,238,217,0.20),0_14px_36px_-12px_rgba(3,9,15,0.88)]"
              : ""
          }`}
          aria-label="Main navigation"
        >
          <div className="px-3 sm:px-5 flex items-center justify-between h-14 sm:h-16 gap-3">
            {/* Left: Solo Geometric MU Logo (No name or text beside logo) */}
            <Link
              href="/"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl transition-transform duration-200 hover:scale-[1.06] hover:opacity-90 active:scale-95 active:bg-[#F0EED9]/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] flex-shrink-0"
              aria-label="MU – go to homepage"
            >
              <BrandLogo variant="mark" size="sm" />
            </Link>

            {/* Right: Desktop Navigation with Sliding Liquid-Glass Active Indicator */}
            <ul
              ref={navListRef}
              className="relative hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0"
              role="list"
            >
              {/* Sliding Liquid-Glass Indicator */}
              <li
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-xl bg-[#F0EED9]/12 border border-[#F0EED9]/25 shadow-[inset_0_1px_0_rgba(240,238,217,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.ready ? 1 : 0,
                }}
              />

              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="relative z-10">
                    <Link
                      ref={(el) => {
                        itemRefs.current[item.href] = el;
                      }}
                      href={item.href}
                      className={`min-h-[44px] inline-flex items-center px-2.5 xl:px-3 py-2 rounded-xl text-xs xl:text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] whitespace-nowrap ${
                        active
                          ? "text-[#F0EED9] font-semibold"
                          : "text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#F0EED9]/[0.06] active:text-[#F0EED9] active:bg-[#F0EED9]/[0.10]"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Menu Toggle (shown whenever links don't fit) */}
            <button
              type="button"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#142A38]/70 border border-[#AAB7A6]/22 text-[#AAB7A6] hover:text-[#F0EED9] hover:border-[#F0EED9]/45 active:text-[#F0EED9] active:border-[#F0EED9]/45 active:bg-[#F0EED9]/10 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] flex-shrink-0"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Subtle Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            className="h-[1.5px] w-full bg-[#AAB7A6]/10 overflow-hidden"
          >
            <div
              className="h-full bg-[#F0EED9]/75 origin-left transition-transform duration-75 ease-out"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </nav>
      </header>

      {/* Overflow Menu Backdrop & Glass Panel (no parent opacity wrapper breaking backdrop-filter) */}
      <div
        className={`fixed inset-0 z-[55] lg:hidden bg-[#091722]/65 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal={isOpen}
        aria-label="Site navigation menu"
        className={`fixed top-0 right-0 bottom-0 z-[60] lg:hidden w-[min(20rem,88vw)] liquid-glass-nav rounded-l-2xl flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0 visible" : "translate-x-full invisible pointer-events-none"
        }`}
      >
        {/* Panel Header: Solo MU logo + Close */}
        <div className="flex items-center justify-between px-4 sm:px-5 h-[66px] border-b border-[#AAB7A6]/20 flex-shrink-0">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            tabIndex={isOpen ? 0 : -1}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl hover:scale-105 active:scale-95 active:bg-[#F0EED9]/10 transition-all"
            aria-label="MU – go to homepage"
          >
            <BrandLogo variant="mark" size="sm" />
          </Link>
          <button
            type="button"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#142A38]/75 border border-[#AAB7A6]/22 text-[#AAB7A6] hover:text-[#F0EED9] hover:border-[#F0EED9]/45 active:text-[#F0EED9] active:border-[#F0EED9]/45 active:bg-[#F0EED9]/10 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            tabIndex={isOpen ? 0 : -1}
          >
            <X size={20} />
          </button>
        </div>

        {/* Links in exact same order with matching hover/tap highlights */}
        <ul className="py-3 px-3 flex-1 overflow-y-auto space-y-1" role="list">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  tabIndex={isOpen ? 0 : -1}
                  className={`flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-xl text-base sm:text-sm font-medium transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] ${
                    active
                      ? "text-[#F0EED9] bg-[#F0EED9]/12 border border-[#F0EED9]/25 shadow-[inset_0_1px_0_rgba(240,238,217,0.22)] font-semibold"
                      : "text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#F0EED9]/[0.06] active:text-[#F0EED9] active:bg-[#F0EED9]/[0.10] border border-transparent hover:border-[#AAB7A6]/20 active:border-[#F0EED9]/25"
                  }`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#F0EED9]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
