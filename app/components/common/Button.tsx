"use client";

import { ButtonHTMLAttributes, forwardRef, useRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#F0EED9] text-[#091722] hover:bg-[#E2DFC8] border border-[#F0EED9] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
  secondary:
    "bg-[#142A38]/55 text-[#F0EED9] hover:bg-[#193445]/75 border border-[#AAB7A6]/35 hover:border-[#F0EED9]/70 backdrop-blur-md",
  ghost:
    "bg-transparent text-[#AAB7A6] hover:text-[#F0EED9] hover:bg-[#142A38]/70 border border-transparent",
  danger:
    "bg-red-800 text-[#F0EED9] hover:bg-red-700 border border-red-600",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3 text-base rounded-xl gap-2",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      className = "",
      onPointerMove,
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const localRef = useRef<HTMLButtonElement | null>(null);

    const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === "mouse" && localRef.current) {
        const rect = localRef.current.getBoundingClientRect();
        localRef.current.style.setProperty("--lg-x", `${e.clientX - rect.left}px`);
        localRef.current.style.setProperty("--lg-y", `${e.clientY - rect.top}px`);
      }
      onPointerMove?.(e);
    };

    return (
      <button
        ref={(node) => {
          localRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        disabled={isDisabled}
        onPointerMove={handlePointerMove}
        className={`group liquid-btn inline-flex items-center justify-center font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091722] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...rest}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
        )}
        {!loading && leftIcon && <span aria-hidden="true">{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
      </button>
    );
  }
);
Button.displayName = "Button";

export default Button;
