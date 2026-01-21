"use client";

import { useState } from "react";
import { Section, SectionHeading } from "@/components/ui";
import PricingCard from "@/components/cards/PricingCard";

type PlanType = "personal" | "business";
type BillingCycle = "monthly" | "yearly";

const personalPlans = {
  monthly: [
    {
      name: "Free",
      price: "$0",
      priceINR: "₹0",
      period: "to get started",
      features: [
        "₹500 One-Time Credit*",
        "Build limited Apps",
        "Custom Site with CMS",
        "Lead Management",
        "Full AI Builder",
        "Free Lifetime Hosting",
        "QwikBuild Branding",
      ],
      ctaText: "Get Started",
      note: "*Top up needed if balance is exhausted",
    },
    {
      name: "Starter",
      price: "$7.5",
      priceINR: "₹375",
      period: "/month + applicable charges",
      features: [
        "₹6,000 Usage Balance*",
        "Build Unlimited Apps",
        "Custom Domain",
        "No QwikBuild Branding",
        "Detailed Analytics",
        "Lead Management",
        "Custom Site with CMS",
      ],
      ctaText: "Upgrade Now",
      note: "*Top up needed if balance is exhausted",
    },
    {
      name: "Pro",
      price: "$30",
      priceINR: "₹1,500",
      period: "/month + applicable charges",
      features: [
        "₹28,800 Usage Balance*",
        "Build Unlimited Apps",
        "Accept Online Payments",
        "Payment Dashboard",
        "Custom Domain (10 Apps)",
        "No QwikBuild Branding",
        "Detailed Analytics",
      ],
      highlighted: true,
      ctaText: "Upgrade Now",
      note: "*Top up needed if balance is exhausted",
    },
    {
      name: "Ultra",
      price: "$75",
      priceINR: "₹3,750",
      period: "/month + applicable charges",
      features: [
        "₹84,000 Usage Balance*",
        "Build Unlimited Apps",
        "Custom WhatsApp bots",
        "Developer Console",
        "Advanced AI Models",
        "Custom AI Agent",
        "24/7 Engineer Support",
      ],
      ctaText: "Upgrade Now",
      note: "*Top up needed if balance is exhausted",
    },
  ],
  yearly: [
    {
      name: "Free",
      price: "$0",
      priceINR: "₹0",
      period: "to get started",
      features: [
        "₹500 One-Time Credit*",
        "Build limited Apps",
        "Custom Site with CMS",
        "Lead Management",
        "Full AI Builder",
        "Free Lifetime Hosting",
        "QwikBuild Branding",
      ],
      ctaText: "Get Started",
      note: "*Top up needed if balance is exhausted",
    },
    {
      name: "Starter",
      price: "$5.63",
      priceINR: "₹281",
      period: "/month billed yearly",
      features: [
        "₹6,000 Usage Balance*",
        "Build Unlimited Apps",
        "Custom Domain",
        "No QwikBuild Branding",
        "Detailed Analytics",
        "Lead Management",
        "Custom Site with CMS",
      ],
      ctaText: "Upgrade Now",
      note: "*Top up needed if balance is exhausted",
    },
    {
      name: "Pro",
      price: "$22.50",
      priceINR: "₹1,125",
      period: "/month billed yearly",
      features: [
        "₹28,800 Usage Balance*",
        "Build Unlimited Apps",
        "Accept Online Payments",
        "Payment Dashboard",
        "Custom Domain (10 Apps)",
        "No QwikBuild Branding",
        "Detailed Analytics",
      ],
      highlighted: true,
      ctaText: "Upgrade Now",
      note: "*Top up needed if balance is exhausted",
    },
    {
      name: "Ultra",
      price: "$56.25",
      priceINR: "₹2,813",
      period: "/month billed yearly",
      features: [
        "₹84,000 Usage Balance*",
        "Build Unlimited Apps",
        "Custom WhatsApp bots",
        "Developer Console",
        "Advanced AI Models",
        "Custom AI Agent",
        "24/7 Engineer Support",
      ],
      ctaText: "Upgrade Now",
      note: "*Top up needed if balance is exhausted",
    },
  ],
};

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
    ctaText: "Contact Sales",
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
    ctaText: "Contact Sales",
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
    ctaText: "Contact Sales",
  },
];

export default function Pricing() {
  const [planType, setPlanType] = useState<PlanType>("personal");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  const currentPlans = planType === "personal" ? personalPlans[billingCycle] : businessPlans;

  return (
    <Section id="pricing">
      <SectionHeading
        title="Flat pricing for all your needs"
        subtitle="From side projects to business applications, we've got you covered."
      />

      {/* Plan Type Toggle */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex rounded-lg border border-border p-1 bg-surface/50">
          <button
            onClick={() => setPlanType("personal")}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              planType === "personal"
                ? "bg-white text-text-primary shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Personal
          </button>
          <button
            onClick={() => setPlanType("business")}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
              planType === "business"
                ? "bg-white text-text-primary shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Business
          </button>
        </div>
      </div>

      {/* Billing Cycle Toggle (only for personal) */}
      {planType === "personal" && (
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-full border border-border p-1 bg-white">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                billingCycle === "monthly"
                  ? "bg-text-primary text-white"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                billingCycle === "yearly"
                  ? "bg-accent text-white"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Yearly (Save 25%)
            </button>
          </div>
        </div>
      )}

      {/* Pricing Cards */}
      <div
        className={`grid gap-6 ${
          planType === "personal"
            ? "md:grid-cols-2 lg:grid-cols-4"
            : "md:grid-cols-3 max-w-4xl mx-auto"
        }`}
      >
        {currentPlans.map((plan, index) => (
          <PricingCard key={plan.name + index} {...plan} />
        ))}
      </div>
    </Section>
  );
}
