"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const thoughts = [
  "Reply to mom's text",
  "Book dentist appointment",
  "Send that email",
  "Clean the kitchen",
  "Update resume",
  "Return those shoes",
  "Call insurance",
  "Pay bills",
  "Schedule meeting",
  "Fix bike tire",
];

export function FloatingThoughts() {
  const [visibleThoughts, setVisibleThoughts] = useState<string[]>([]);

  useEffect(() => {
    // Randomly select 4-5 thoughts
    const selected = thoughts
      .sort(() => Math.random() - 0.5)
      .slice(0, 4 + Math.floor(Math.random() * 2));
    setVisibleThoughts(selected);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {visibleThoughts.map((thought, index) => (
        <motion.div
          key={thought}
          initial={{ 
            opacity: 0,
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
          }}
          animate={{ 
            opacity: [0, 0.6, 0.6, 0],
            y: -100,
            x: Math.random() * window.innerWidth,
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            delay: index * 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute text-sm font-medium text-slate-400 whitespace-nowrap"
        >
          {thought}
        </motion.div>
      ))}
    </div>
  );
}
