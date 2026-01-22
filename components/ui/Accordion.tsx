"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, X } from "lucide-react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

function AccordionItemComponent({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [item.answer]);

  return (
    <div
      className="px-6"
      style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.5)" }}
    >
      <button
        onClick={onToggle}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span
          className={`text-lg font-medium font-display transition-all duration-300 pr-8 ${
            isOpen
              ? "bg-gradient-to-r from-[#4ADE80] to-[#22C55E] bg-clip-text text-transparent"
              : "text-text-primary group-hover:text-[#4ADE80]"
          }`}
        >
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 p-2 rounded-full transition-all duration-300 ${
            isOpen ? "text-white" : "text-text-secondary"
          }`}
          style={
            isOpen
              ? { background: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)" }
              : { background: "rgba(255, 255, 255, 0.8)", border: "1px solid rgba(255, 255, 255, 0.5)" }
          }
        >
          {isOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{
          height: isOpen ? height : 0,
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div ref={contentRef}>
          <p className="pb-6 text-text-secondary leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      {items.map((item, index) => (
        <AccordionItemComponent
          key={index}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => toggleItem(index)}
        />
      ))}
    </div>
  );
}
