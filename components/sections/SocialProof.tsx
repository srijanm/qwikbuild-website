"use client";

// Placeholder logos - replace with actual VC logos
const logos = [
  { name: "VC 1", src: "/images/logos/vc1.svg" },
  { name: "VC 2", src: "/images/logos/vc2.svg" },
  { name: "VC 3", src: "/images/logos/vc3.svg" },
  { name: "VC 4", src: "/images/logos/vc4.svg" },
  { name: "VC 5", src: "/images/logos/vc5.svg" },
  { name: "VC 6", src: "/images/logos/vc6.svg" },
];

export default function SocialProof() {
  return (
    <section className="py-16 border-y border-border bg-surface/50">
      <div className="max-w-container mx-auto px-6">
        {/* Stats Line */}
        <p className="text-center text-lg text-text-secondary">
          <span className="text-text-primary font-semibold">10,000+</span> users in{" "}
          <span className="text-text-primary font-semibold">100+</span> countries have built{" "}
          <span className="text-text-primary font-semibold">15,000+</span> apps.
        </p>
      </div>

      {/* Marquee */}
      <div className="mt-10 overflow-hidden">
        <p className="text-center text-sm text-text-secondary mb-6">Backed by the best</p>
        <div className="relative">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling logos */}
          <div className="flex animate-marquee">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 h-8 w-32 flex items-center justify-center"
              >
                {/* Placeholder - replace with actual logo images */}
                <div className="h-6 w-24 bg-border rounded flex items-center justify-center">
                  <span className="text-xs text-text-secondary">{logo.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
