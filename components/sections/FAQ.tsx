import { Section, SectionHeading, Accordion } from "@/components/ui";

const faqItems = [
  {
    question: "What is Qwikbuild?",
    answer: "Qwikbuild is an AI-powered no-code platform that lets you build production-ready applications in minutes. It includes everything you need: AI assistance, security, hosting, and deployment.",
  },
  {
    question: "Do I need coding skills?",
    answer: "No! Qwikbuild is designed for everyone. Whether you're a designer, entrepreneur, or business owner, you can build apps without writing a single line of code.",
  },
  {
    question: "How does the WhatsApp builder work?",
    answer: "Simply scan the QR code to start a chat with our AI on WhatsApp. Describe what you want to build, and the AI will create it for you. It works in over 57 languages.",
  },
  {
    question: "What kind of apps can I build?",
    answer: "You can build websites, business tools, SAAS applications, portfolios, internal tools, and more. If you can imagine it, Qwikbuild can help you build it.",
  },
  {
    question: "What's included in the free plan?",
    answer: "The free plan includes ₹500 in credits, the full AI builder, custom site with CMS, lead management, and free lifetime hosting with Qwikbuild branding.",
  },
  {
    question: "What is human in the loop support?",
    answer: "Our business plans include access to Full-stack Development Engineers (FDEs) who can help you architect solutions, review your builds, and provide hands-on support.",
  },
];

export default function FAQ() {
  return (
    <Section id="faq" className="bg-surface/30">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title="Frequently asked questions"
          subtitle="Everything you need to know about Qwikbuild."
        />
        <Accordion items={faqItems} />
      </div>
    </Section>
  );
}
