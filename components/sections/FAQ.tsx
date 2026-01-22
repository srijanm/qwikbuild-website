"use client";

import { motion } from "framer-motion";
import { Section, GlassCard, GradientText, Accordion, AnimatedHeading } from "@/components/ui";
import { FAQ_ITEMS } from "@/lib/content";

export default function FAQ() {
  return (
    <Section id="faq">
      <div className="max-w-3xl mx-auto">
        {/* Animated Section Heading */}
        <AnimatedHeading className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight font-display">
            <GradientText>Frequently asked</GradientText> questions
          </h2>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
            Everything you need to know about Qwikbuild.
          </p>
        </AnimatedHeading>

        {/* FAQ Container with glass styling - Animated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <GlassCard hover={false} className="p-0 overflow-hidden">
            <Accordion items={FAQ_ITEMS} />
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}
