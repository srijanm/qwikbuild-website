"use client";

import { motion } from "framer-motion";
import { Section, GlassCard, GradientText, Accordion, AnimatedHeading } from "@/components/ui";
import { FAQ_ITEMS } from "@/lib/content";

export default function FAQ() {
  return (
    <Section id="faq">
      <div className="max-w-3xl mx-auto">
        <AnimatedHeading className="text-center mb-12 md:mb-16">
          <h2 className="text-[24px] md:text-[32px] lg:text-[40px] font-semibold text-warm-black tracking-[-0.02em] leading-[1.2] font-display">
            <GradientText>Frequently asked</GradientText> questions
          </h2>
          <p className="mt-4 text-lg text-stone max-w-2xl mx-auto leading-[1.7]">
            Everything you need to know about AgentQ.
          </p>
        </AnimatedHeading>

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
