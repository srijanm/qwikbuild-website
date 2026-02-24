import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", hover = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`
          bg-sage-surface rounded-card p-6
          shadow-[0_1px_2px_rgba(28,24,20,0.05)]
          ${hover ? "transition-shadow duration-200 hover:shadow-[0_4px_12px_rgba(28,24,20,0.08)]" : ""}
          ${className}
        `}
        style={{ border: "1px solid rgba(28, 24, 20, 0.08)" }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
export default Card;
