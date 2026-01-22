import { Section, SectionHeading, GlassCard } from "@/components/ui";
import Accordion from "@/components/ui/Accordion";

const businessFaqItems = [
  {
    question: "How quickly can we get started?",
    answer: "Most teams are up and running within 24-48 hours. We'll help you identify your first project and get building immediately.",
  },
  {
    question: "What kind of apps can we build for our business?",
    answer: "Anything from internal dashboards, CRMs, booking systems, inventory management, invoicing tools, customer portals, and more. If your team uses spreadsheets for it, we can probably build an app for it.",
  },
  {
    question: "How does the human support work?",
    answer: "Depending on your plan, you get access to real engineers via Slack, scheduled calls, or embedded in your team. They help with architecture decisions, troubleshooting, and strategic guidance.",
  },
  {
    question: "Is our data secure?",
    answer: "Yes. All business data is encrypted at rest and in transit. We're SOC 2 compliant and can work with your security team on specific requirements.",
  },
  {
    question: "Can we integrate with our existing tools?",
    answer: "Absolutely. Qwikbuild connects with popular tools like Slack, Google Workspace, Salesforce, HubSpot, and hundreds more via API integrations.",
  },
  {
    question: "What if we need custom development beyond Qwikbuild?",
    answer: "Our CTO plan includes strategic guidance on when and how to extend beyond Qwikbuild. We can help you plan for scale and even recommend development partners if needed.",
  },
];

export default function BusinessFAQ() {
  return (
    <Section id="resources" className="bg-gray-50/50">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title="Frequently asked questions"
          subtitle="Everything you need to know about Qwikbuild for Business."
        />
        <GlassCard hover={false} className="p-0 overflow-hidden">
          <Accordion items={businessFaqItems} />
        </GlassCard>
      </div>
    </Section>
  );
}
