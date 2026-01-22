interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
}

export default function GradientText({
  children,
  className = "",
  as: Component = "span",
}: GradientTextProps) {
  return (
    <Component
      className={`inline-block bg-clip-text text-transparent transition-all duration-300 hover:brightness-110 ${className}`}
      style={{
        background: "linear-gradient(135deg, #22C55E 0%, #4ADE80 50%, #10B981 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        filter: "drop-shadow(0 2px 10px rgba(74, 222, 128, 0.3))",
      }}
    >
      {children}
    </Component>
  );
}
