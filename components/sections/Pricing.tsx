"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section, GradientText, AnimatedHeading } from "@/components/ui";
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

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

export default function Pricing() {
  const [planType, setPlanType] = useState<PlanType>("personal");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  const currentPlans = planType === "personal" ? personalPlans[billingCycle] : businessPlans;

  return (
    <Section id="pricing">
      {/* Animated Section Heading */}
      <AnimatedHeading className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight font-display">
          <GradientText>Flat pricing</GradientText> for all your needs
        </h2>
        <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
          From side projects to business applications, we&apos;ve got you covered.
        </p>
      </AnimatedHeading>

      {/* Plan Type Toggle - Glass styled */}
      <motion.div
        className="flex justify-center mb-6"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div
          className="inline-flex rounded-full p-1.5 backdrop-blur-xl"
          style={{
            background: "rgba(255, 255, 255, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
          }}
        >
          <button
            onClick={() => setPlanType("personal")}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              planType === "personal"
                ? "text-white shadow-lg"
                : "text-text-secondary hover:text-text-primary"
            }`}
            style={
              planType === "personal"
                ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
                : undefined
            }
          >
            Personal
          </button>
          <button
            onClick={() => setPlanType("business")}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              planType === "business"
                ? "text-white shadow-lg"
                : "text-text-secondary hover:text-text-primary"
            }`}
            style={
              planType === "business"
                ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
                : undefined
            }
          >
            Business
          </button>
        </div>
      </motion.div>

      {/* Billing Cycle Toggle (only for personal) - Glass styled */}
      {planType === "personal" && (
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div
            className="inline-flex rounded-full p-1 backdrop-blur-xl"
            style={{
              background: "rgba(255, 255, 255, 0.7)",
              border: "1px solid rgba(255, 255, 255, 0.5)",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
            }}
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                billingCycle === "monthly"
                  ? "bg-text-primary text-white shadow-md"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                billingCycle === "yearly"
                  ? "text-white shadow-md"
                  : "text-text-secondary hover:text-text-primary"
              }`}
              style={
                billingCycle === "yearly"
                  ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
                  : undefined
              }
            >
              Yearly (Save 25%)
            </button>
          </div>
        </motion.div>
      )}

      {/* Pricing Cards - Staggered animation */}
      <div
        className={`grid gap-6 ${
          planType === "personal"
            ? "md:grid-cols-2 lg:grid-cols-4"
            : "md:grid-cols-3 max-w-4xl mx-auto"
        }`}
      >
        {currentPlans.map((plan, index) => (
          <motion.div
            key={plan.name + index}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <PricingCard {...plan} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
