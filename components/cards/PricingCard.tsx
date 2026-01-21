import { Check } from "lucide-react";
import { Card, Button, Badge } from "@/components/ui";

interface PricingCardProps {
  name: string;
  price: string;
  priceINR?: string;
  period?: string;
  description?: string;
  features: string[];
  highlighted?: boolean;
  ctaText?: string;
  note?: string;
}

export default function PricingCard({
  name,
  price,
  priceINR,
  period = "/month",
  description,
  features,
  highlighted = false,
  ctaText = "Get Started",
  note,
}: PricingCardProps) {
  return (
    <Card
      hover={false}
      className={`relative flex flex-col h-full ${
        highlighted ? "border-accent border-2 shadow-lg" : ""
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge variant="accent">Popular</Badge>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-text-primary">{name}</h3>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-4xl font-bold text-text-primary">{price}</span>
          {priceINR && (
            <span className="text-lg text-text-secondary">| {priceINR}</span>
          )}
        </div>
        {period && (
          <p className="text-sm text-text-secondary mt-1">{period}</p>
        )}
        {description && (
          <p className="text-sm text-text-secondary mt-3">{description}</p>
        )}
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium text-text-secondary mb-4">Includes:</p>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3 text-sm">
              <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              <span className="text-text-primary">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {note && (
        <p className="text-xs text-text-secondary mt-4">{note}</p>
      )}

      <div className="mt-8">
        <Button
          variant={highlighted ? "primary" : "secondary"}
          className="w-full"
        >
          {ctaText}
        </Button>
      </div>
    </Card>
  );
}
