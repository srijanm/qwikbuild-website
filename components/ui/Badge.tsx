interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "gradient";
  className?: string;
}

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  if (variant === "gradient") {
    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white ${className}`}
        style={{
          background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
        }}
      >
        {children}
      </span>
    );
  }

  const variants = {
    default: "bg-surface text-text-secondary border border-border",
    accent: "bg-gradient-to-r from-[#4ADE80]/15 to-[#22C55E]/15 text-[#16A34A] border border-[#4ADE80]/30",
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
