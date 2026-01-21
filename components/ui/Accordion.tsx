"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={index}>
            <button
              onClick={() => toggleItem(index)}
              className="w-full py-6 flex items-center justify-between text-left group"
            >
              <span className="text-lg font-medium text-text-primary group-hover:text-accent transition-colors pr-8">
                {item.question}
              </span>
              <span
                className={`flex-shrink-0 p-1 rounded-full transition-all duration-200 ${
                  isOpen ? "bg-accent text-white rotate-0" : "bg-surface text-text-secondary"
                }`}
              >
                {isOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <p className="pb-6 text-text-secondary leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
