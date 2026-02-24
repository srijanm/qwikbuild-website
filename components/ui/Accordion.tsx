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
      style={{ borderBottom: "1px solid rgba(28, 24, 20, 0.08)" }}
    >
      <button
        onClick={onToggle}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span
          className={`text-lg font-medium font-display transition-all duration-300 pr-8 ${
            isOpen
              ? "text-forest"
              : "text-warm-black group-hover:text-forest"
          }`}
        >
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 p-2 rounded-full transition-all duration-300 ${
            isOpen ? "text-white" : "text-stone"
          }`}
          style={
            isOpen
              ? { background: "linear-gradient(135deg, #007745, #2BA8A8)" }
              : { background: "#EAECE8", border: "1px solid rgba(28, 24, 20, 0.08)" }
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
          <p className="pb-6 text-stone leading-relaxed">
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
