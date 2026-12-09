"use client";

import React, { useRef } from "react";

interface LiquidGlassSurfaceProps extends React.HTMLAttributes<HTMLElement> {
  as?: "div" | "article" | "section" | "li";
  interactive?: boolean;
  children: React.ReactNode;
}

/**
 * Apple iOS 26-inspired Liquid Glass card/panel container with
 * mouse-only caustic light tracking and crisp specular border highlights.
 */
export default function LiquidGlassSurface({
  as: Tag = "div",
  interactive = true,
  className = "",
  children,
  onPointerMove,
  ...rest
}: LiquidGlassSurfaceProps) {
  const ref = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && ref.current && interactive) {
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.setProperty("--lg-x", `${e.clientX - rect.left}px`);
      ref.current.style.setProperty("--lg-y", `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <Tag
      ref={ref as never}
      onPointerMove={handlePointerMove}
      className={`liquid-glass ${interactive ? "liquid-glass-interactive" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
