import { HTMLAttributes, forwardRef } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className = "", hover = true, glow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          rounded-card p-6
          ${hover ? "transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(28,24,20,0.12)]" : ""}
          ${className}
        `}
        style={{
          background: "#EAECE8",
          border: "1px solid rgba(28, 24, 20, 0.08)",
          boxShadow: glow
            ? "0 8px 32px rgba(28, 24, 20, 0.08), 0 0 40px rgba(0, 119, 69, 0.1)"
            : "0 8px 32px rgba(28, 24, 20, 0.08)",
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
export default GlassCard;
