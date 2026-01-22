import { Section, GlassCard } from "@/components/ui";

const features = [
  {
    icon: "✨",
    title: "Turn ideas into functional apps",
    description: "Turn ideas and spreadsheets into fully functional internal apps your team can actually use, not just plan on paper.",
  },
  {
    icon: "🤖",
    title: "AI transformation without the overhead",
    description: "AI transformation without agencies, developers or expensive \"AI Specialists\".",
  },
  {
    icon: "⚡",
    title: "No vendor headaches",
    description: "No vendor management, hourly billing or delays. Just results.",
  },
  {
    icon: "🤝",
    title: "Human in the loop comfort",
    description: "Real engineers available when you need guidance, not just AI responses.",
  },
];

export default function BusinessFeatures() {
  return (
    <Section id="solutions">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-text-primary tracking-tight">
            Why businesses choose Qwikbuild
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <GlassCard key={index} className="p-8">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-display font-semibold text-text-primary mb-2">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  );
}
