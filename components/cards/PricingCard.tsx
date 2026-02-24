"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui";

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
    <div
      className={`relative flex flex-col h-full rounded-card p-6 transition-all duration-300 hover:-translate-y-1 ${
        highlighted ? "hover:shadow-[0_16px_48px_rgba(0,119,69,0.12)]" : "hover:shadow-[0_16px_48px_rgba(28,24,20,0.1)]"
      }`}
      style={{
        background: "#EAECE8",
        border: highlighted ? "2px solid #007745" : "1px solid rgba(28, 24, 20, 0.08)",
        boxShadow: highlighted
          ? "0 8px 32px rgba(28, 24, 20, 0.08), 0 0 0 1px rgba(0, 119, 69, 0.15)"
          : "0 4px 12px rgba(28, 24, 20, 0.06)",
      }}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white"
            style={{
              background: "linear-gradient(135deg, #007745, #2BA8A8)",
            }}
          >
            Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-warm-black font-display">{name}</h3>
        <div className="mt-4 flex items-baseline gap-2">
          <span
            className={`text-4xl font-bold font-display ${
              highlighted
                ? "text-forest"
                : "text-warm-black"
            }`}
          >
            {price}
          </span>
          {priceINR && (
            <span className="text-lg text-stone">| {priceINR}</span>
          )}
        </div>
        {period && (
          <p className="text-sm text-stone mt-1">{period}</p>
        )}
        {description && (
          <p className="text-sm text-stone mt-3">{description}</p>
        )}
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium text-stone mb-4">Includes:</p>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3 text-sm">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: "linear-gradient(135deg, #007745, #2BA8A8)",
                }}
              >
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-warm-black">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {note && (
        <p className="text-xs text-stone mt-4">{note}</p>
      )}

      <div className="mt-8">
        <Button
          variant={highlighted ? "primary" : "secondary"}
          className="w-full"
        >
          {ctaText}
        </Button>
      </div>
    </div>
  );
}
