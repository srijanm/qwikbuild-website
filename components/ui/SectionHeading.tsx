interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : ""}`}>
      <h2 className="text-[32px] lg:text-[40px] font-display font-semibold text-warm-black tracking-[-0.02em] leading-[1.2]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-stone max-w-2xl mx-auto leading-[1.7]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
