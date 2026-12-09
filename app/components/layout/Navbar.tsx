"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/app/data/navigation";
import BrandLogo from "@/app/components/common/BrandLogo";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#102330]/95 backdrop-blur-md border-b border-[#AAB7A6]/20"
            : "bg-[#091722]/90 border-b border-[#AAB7A6]/10"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Left Side: Compact MU Logo + Brand Name */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] rounded-md flex-shrink-0 min-w-0"
              aria-label="Muhaimin Islam Utso – go to homepage"
            >
              <BrandLogo variant="mark" size="sm" />
              <span className="font-sans text-sm font-semibold tracking-[0.12em] uppercase text-[#F0EED9] group-hover:text-[#AAB7A6] transition-colors hidden 2xl:inline whitespace-nowrap">
                MUHAIMIN ISLAM UTSO
              </span>
              <span className="font-mono text-sm sm:text-base font-bold tracking-[0.16em] uppercase text-[#F0EED9] group-hover:text-[#AAB7A6] transition-colors 2xl:hidden whitespace-nowrap">
                UTSO
              </span>
            </Link>

            {/* Right Side: Desktop navigation (switches safely at xl for 10 links without crowding) */}
            <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0" role="list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`px-2 xl:px-2.5 py-2 rounded-md text-xs xl:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] whitespace-nowrap ${
                      isActive(item.href)
                        ? "text-[#F0EED9] bg-[#142A38] border border-[#AAB7A6]/25 font-semibold"
                        : "text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#142A38]/70"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile & Tablet menu toggle */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-md text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#142A38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] flex-shrink-0"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#091722]/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Menu panel (flex column prevents footer overlap on short viewports) */}
          <div className="absolute top-0 right-0 w-[min(18.5rem,85vw)] h-full bg-[#102330] border-l border-[#AAB7A6]/20 shadow-2xl flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#AAB7A6]/20 flex-shrink-0">
              <div className="flex items-center gap-2">
                <BrandLogo variant="mark" size="sm" />
                <span className="font-mono text-sm text-[#F0EED9] font-semibold tracking-wider">
                  UTSO
                </span>
              </div>
              <button
                type="button"
                className="p-1.5 rounded text-[#AAB7A6] hover:text-[#F0EED9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <ul className="py-2 flex-1 overflow-y-auto" role="list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center px-6 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:bg-[#142A38] ${
                      isActive(item.href)
                        ? "text-[#F0EED9] bg-[#142A38] border-r-2 border-[#F0EED9] font-semibold"
                        : "text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#142A38]/60"
                    }`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="p-4 border-t border-[#AAB7A6]/20 flex-shrink-0">
              <p className="font-mono text-xs text-[#AAB7A6] text-center">
                <span className="text-[#F0EED9]">MU · </span>Full-Stack Developer
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
