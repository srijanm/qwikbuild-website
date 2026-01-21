import { Section, Button } from "@/components/ui";

export default function FinalCTA() {
  return (
    <Section className="bg-gradient-to-b from-white to-surface/50">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl lg:text-5xl font-bold text-text-primary tracking-tight">
          Stop generating code.
          <br />
          <span className="text-accent">Start building apps.</span>
        </h2>
        <p className="mt-6 text-lg text-text-secondary">
          Join 10,000+ builders creating production-ready applications in minutes.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg">Start Building</Button>
          <Button size="lg" variant="secondary">Talk to Sales</Button>
        </div>
      </div>
    </Section>
  );
}
