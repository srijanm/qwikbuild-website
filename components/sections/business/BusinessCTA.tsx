import { Section, Button } from "@/components/ui";

export default function BusinessCTA() {
  return (
    <Section>
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-text-primary tracking-tight">
          Ready to transform your business?
        </h2>
        <p className="mt-4 text-lg text-text-secondary">
          Join hundreds of teams building custom tools with Qwikbuild.
        </p>
        <div className="mt-10">
          <Button size="lg">Book a Call</Button>
        </div>
      </div>
    </Section>
  );
}
