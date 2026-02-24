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
          background: "linear-gradient(135deg, #007745, #2BA8A8)",
        }}
      >
        {children}
      </span>
    );
  }

  const variants = {
    default: "bg-sage-surface text-stone",
    accent: "bg-forest/10 text-forest",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${variants[variant]} ${className}`}
      style={{ border: "1px solid rgba(28, 24, 20, 0.08)" }}
    >
      {children}
    </span>
  );
}
