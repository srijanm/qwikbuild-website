"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium font-sans transition-all duration-300 rounded-full";

    const variants = {
      primary: "text-white hover:scale-[1.02] active:scale-[0.98]",
      secondary: "bg-white text-text-primary hover:bg-gray-50 shadow-sm",
      ghost: "text-text-secondary hover:text-text-primary hover:bg-gray-100",
    };

    const sizes = {
      sm: "px-5 py-2 text-sm",
      md: "px-6 py-2.5 text-base",
      lg: "px-8 py-3 text-lg",
    };

    const getVariantStyles = () => {
      if (variant === "primary") {
        return {
          background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
          boxShadow: "0 4px 14px rgba(34, 197, 94, 0.4)",
        };
      }
      if (variant === "secondary") {
        return {
          border: "1.5px solid #E5E7EB",
        };
      }
      return {};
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
