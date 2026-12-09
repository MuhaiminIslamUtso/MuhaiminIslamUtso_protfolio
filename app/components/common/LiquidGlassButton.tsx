"use client";

import React, { useRef } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost" | "glass";
type Size = "sm" | "md" | "lg";

interface LiquidGlassButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  title?: string;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#F0EED9] text-[#091722] border border-[#F0EED9] font-semibold hover:bg-[#E2DFC8] active:bg-[#E2DFC8] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_-10px_rgba(240,238,217,0.35)]",
  secondary:
    "bg-[#142A38]/55 text-[#F0EED9] border border-[#AAB7A6]/35 hover:border-[#F0EED9]/70 hover:bg-[#193445]/75 active:border-[#F0EED9]/70 active:bg-[#193445]/75 backdrop-blur-md shadow-[inset_0_1px_0_rgba(240,238,217,0.14)] font-medium",
  glass:
    "bg-[#102330]/65 text-[#AAB7A6] border border-[#AAB7A6]/20 hover:text-[#F0EED9] hover:border-[#F0EED9]/45 hover:bg-[#142A38]/80 active:text-[#F0EED9] active:border-[#F0EED9]/45 active:bg-[#142A38]/80 backdrop-blur-md shadow-[inset_0_1px_0_rgba(240,238,217,0.1)] font-medium",
  ghost:
    "bg-transparent text-[#AAB7A6] border border-transparent hover:text-[#F0EED9] hover:bg-[#142A38]/65 active:text-[#F0EED9] active:bg-[#142A38]/65 font-medium",
};

const sizeStyles: Record<Size, string> = {
  sm: "min-h-[44px] px-4 py-2.5 text-xs rounded-xl gap-1.5",
  md: "min-h-[44px] px-4 sm:px-5 py-2.5 text-xs sm:text-sm rounded-xl gap-2",
  lg: "min-h-[44px] px-5 sm:px-6 py-3 text-xs sm:text-sm rounded-xl gap-2",
};

export default function LiquidGlassButton({
  children,
  variant = "secondary",
  size = "md",
  href,
  external = false,
  className = "",
  ariaLabel,
  onClick,
  type = "button",
  disabled = false,
  title,
}: LiquidGlassButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && elRef.current) {
      const rect = elRef.current.getBoundingClientRect();
      elRef.current.style.setProperty("--lg-x", `${e.clientX - rect.left}px`);
      elRef.current.style.setProperty("--lg-y", `${e.clientY - rect.top}px`);
    }
  };

  const baseClasses = `group liquid-btn inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091722] disabled:opacity-50 disabled:cursor-not-allowed select-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          ref={elRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          title={title}
          onPointerMove={handlePointerMove}
          onClick={onClick}
          className={baseClasses}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        title={title}
        onPointerMove={handlePointerMove}
        onClick={onClick}
        className={baseClasses}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      title={title}
      onPointerMove={handlePointerMove}
      onClick={onClick}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
