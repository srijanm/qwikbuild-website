"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface FloatingBadgeProps {
  text: string;
  avatars?: string[];
  className?: string;
}

export default function FloatingBadge({
  text,
  avatars,
  className = "",
}: FloatingBadgeProps) {
  return (
    <motion.div
      className={`
        inline-flex items-center gap-3 px-4 py-2 rounded-full
        ${className}
      `}
      style={{
        background: "#EAECE8",
        border: "1px solid rgba(28, 24, 20, 0.08)",
        boxShadow: "0 4px 12px rgba(28, 24, 20, 0.08)",
      }}
      animate={{
        y: [0, -5, 0],
      }}
      transition={{
        duration: 3,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop",
      }}
    >
      {avatars && avatars.length > 0 && (
        <div className="flex items-center">
          {avatars.slice(0, 4).map((avatar, index) => (
            <div
              key={index}
              className={`relative w-7 h-7 rounded-full border-2 border-sage-wash overflow-hidden ${
                index > 0 ? "-ml-2" : ""
              }`}
              style={{ zIndex: avatars.length - index }}
            >
              <Image
                src={avatar}
                alt=""
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}
      <span className="text-sm font-medium text-warm-black">{text}</span>
    </motion.div>
  );
}
