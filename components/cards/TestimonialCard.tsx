import { Card } from "@/components/ui";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}

export default function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <Card className="h-full flex flex-col">
      <blockquote className="text-lg text-text-primary leading-relaxed flex-1">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="mt-6 pt-6 border-t border-border">
        <p className="font-semibold text-text-primary">{name}</p>
        <p className="text-sm text-text-secondary">{role}</p>
      </div>
    </Card>
  );
}
