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
          rounded-2xl p-6 backdrop-blur-xl
          ${hover ? "transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)]" : ""}
          ${className}
        `}
        style={{
          background: "rgba(255, 255, 255, 0.7)",
          border: "1px solid rgba(255, 255, 255, 0.5)",
          boxShadow: glow
            ? "0 8px 32px rgba(0, 0, 0, 0.08), 0 0 40px rgba(74, 222, 128, 0.15)"
            : "0 8px 32px rgba(0, 0, 0, 0.08)",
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
