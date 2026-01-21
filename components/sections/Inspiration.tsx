"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeading, Button, Badge } from "@/components/ui";

const projects = [
  {
    id: 1,
    name: "Inventory Tracker",
    category: "Internal Business Tools",
    description: "A complete inventory management system built in under 2 hours. Tracks stock levels, sends low-stock alerts, and generates reports automatically.",
    image: "/images/projects/inventory.png",
    url: "#",
  },
  {
    id: 2,
    name: "Personal Blog",
    category: "Personal Websites",
    description: "A minimalist blog with built-in CMS, custom domain, and SEO optimization. From idea to published in 30 minutes.",
    image: "/images/projects/blog.png",
    url: "#",
  },
  {
    id: 3,
    name: "Habit Tracker",
    category: "Side Projects",
    description: "Daily habit tracking app with streaks, reminders, and progress visualizations. Built as a weekend project, now has 500+ users.",
    image: "/images/projects/habits.png",
    url: "#",
  },
  {
    id: 4,
    name: "Client Portal",
    category: "SAAS Apps",
    description: "White-label client portal for agencies. Secure file sharing, project updates, and invoicing in one place.",
    image: "/images/projects/portal.png",
    url: "#",
  },
  {
    id: 5,
    name: "Design Portfolio",
    category: "Portfolios",
    description: "Stunning portfolio showcasing design work with smooth animations, case studies, and contact form integration.",
    image: "/images/projects/portfolio.png",
    url: "#",
  },
];

export default function Inspiration() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const currentProject = projects[currentIndex];

  return (
    <Section id="inspiration" className="bg-surface/30">
      <SectionHeading
        title="Build something today."
        subtitle="Over 10,000 people are building side hustles, custom business tools or creative projects with Qwikbuild. What are you building?"
      />

      {/* Project Card */}
      <div className="relative max-w-4xl mx-auto">
        <a
          href={currentProject.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block group"
        >
          {/* Image Container */}
          <div className="relative aspect-[16/10] bg-white rounded-2xl border border-border overflow-hidden shadow-sm group-hover:shadow-lg transition-shadow duration-300">
            {/* Placeholder for project image */}
            <div className="absolute inset-0 flex items-center justify-center bg-surface">
              <p className="text-text-secondary">{currentProject.name} preview</p>
            </div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <Badge variant="accent">{currentProject.category}</Badge>
            </div>
          </div>

          {/* Project Info */}
          <div className="mt-6 text-center">
            <h3 className="text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors">
              {currentProject.name}
            </h3>
            <p className="mt-2 text-text-secondary max-w-2xl mx-auto">
              {currentProject.description}
            </p>
          </div>
        </a>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-0 top-1/3 -translate-x-12 p-2 rounded-full border border-border bg-white hover:bg-surface transition-colors"
          aria-label="Previous project"
        >
          <ChevronLeft className="w-5 h-5 text-text-secondary" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-0 top-1/3 translate-x-12 p-2 rounded-full border border-border bg-white hover:bg-surface transition-colors"
          aria-label="Next project"
        >
          <ChevronRight className="w-5 h-5 text-text-secondary" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentIndex
                ? "bg-accent w-6"
                : "bg-border hover:bg-text-secondary/50"
            }`}
            aria-label={`Go to project ${index + 1}`}
          />
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <Button size="lg">Start building</Button>
      </div>
    </Section>
  );
}
