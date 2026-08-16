"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const wisdomQuotes = [
  {
    text: "You don't have to carry everything. Some thoughts can just... float away.",
    author: "Your Inner Peace"
  },
  {
    text: "Closing a loop isn't about being perfect. It's about being present.",
    author: "Mental Clarity"
  },
  {
    text: "Not every open tab needs to stay open. Some deserve to close.",
    author: "Digital Zen"
  },
  {
    text: "Your brain is brilliant at remembering. But it needs permission to forget.",
    author: "Cognitive Rest"
  },
  {
    text: "The things you're avoiding aren't getting smaller. But neither are you.",
    author: "Personal Growth"
  },
  {
    text: "Sometimes 'letting go' is the action you needed to take all along.",
    author: "Release Practice"
  },
  {
    text: "You're allowed to close loops imperfectly. Done beats perfect every time.",
    author: "Progress Philosophy"
  },
  {
    text: "What if the loop isn't yours to close? What if it never was?",
    author: "Boundary Wisdom"
  },
];

export function DailyWisdom() {
  // Get quote based on day of year (so it changes daily but stays consistent)
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const quote = wisdomQuotes[dayOfYear % wisdomQuotes.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="relative max-w-2xl mx-auto mb-12"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 rounded-2xl blur-xl" />
      
      <div className="relative bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <div className="flex-1">
            <p className="text-lg font-serif text-slate-900 mb-2 leading-relaxed italic">
              "{quote.text}"
            </p>
            <p className="text-sm text-slate-500">
              — {quote.author}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
