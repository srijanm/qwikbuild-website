import { Section, SectionHeading } from "@/components/ui";
import PricingCard from "@/components/cards/PricingCard";

const businessPlans = [
  {
    name: "Intern",
    price: "$100-200",
    period: "/month",
    description: "Best if: You know what you want to build + are proficient in tech",
    features: [
      "Basic credits",
      "Minimal support",
      "Issue resolution only",
    ],
    highlighted: false,
    ctaText: "Book a Call",
  },
  {
    name: "SDE II / Developer",
    price: "$200-300",
    period: "/month",
    description: "Best if: You know what you want to build but have minimal tech knowledge",
    features: [
      "Embedded human intelligence",
      "Credits + 2 hours weekly engineer support",
      "Direct consultation calls",
      "Priority Slack support",
    ],
    highlighted: true,
    ctaText: "Book a Call",
  },
  {
    name: "CTO",
    price: "$2,000-5,000",
    period: "/month",
    description: "Best if: You know the problem & solution but don't know how to build it",
    features: [
      "Senior-level strategic guidance",
      "Architecture & database design",
      "Deployment advice",
      "Embedded human intelligence in your team",
    ],
    highlighted: false,
    ctaText: "Book a Call",
  },
];

export default function BusinessPricing() {
  return (
    <Section id="pricing">
      <SectionHeading
        title="How we work"
        subtitle="Choose the plan that matches your needs"
      />

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {businessPlans.map((plan) => (
          <PricingCard
            key={plan.name}
            name={plan.name}
            price={plan.price}
            period={plan.period}
            description={plan.description}
            features={plan.features}
            highlighted={plan.highlighted}
            ctaText={plan.ctaText}
          />
        ))}
      </div>
    </Section>
  );
}
