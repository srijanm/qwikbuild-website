"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium font-body transition-all duration-300";

    const variants = {
      primary: "text-white hover:scale-[1.02] active:scale-[0.98]",
      secondary:
        "bg-sage-surface text-warm-black hover:bg-cool-light/40",
      ghost: "text-stone hover:text-warm-black hover:bg-sage-surface",
    };

    const sizes = {
      sm: "px-5 py-2 text-sm rounded-button",
      md: "px-6 py-2.5 text-base rounded-button",
      lg: "px-8 py-3 text-lg rounded-button",
    };

    const getVariantStyles = () => {
      if (variant === "primary") {
        return {
          background: "linear-gradient(135deg, #007745, #2BA8A8)",
          boxShadow: "0 4px 14px rgba(0, 119, 69, 0.3)",
          borderRadius: "var(--radius-button)",
        };
      }
      if (variant === "secondary") {
        return {
          border: "1px solid rgba(28, 24, 20, 0.08)",
          borderRadius: "var(--radius-button)",
        };
      }
      return {
        borderRadius: "var(--radius-button)",
      };
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        style={getVariantStyles()}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
