"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";
import { useState } from "react";

interface MoodCheckProps {
  openLoopsCount: number;
  onClose: () => void;
  onMoodSelected: (mood: string) => void;
}

export function MoodCheck({ openLoopsCount, onClose, onMoodSelected }: MoodCheckProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const moods = [
    { emoji: "😰", label: "Overwhelmed", color: "from-red-400 to-orange-400" },
    { emoji: "😔", label: "Tired", color: "from-blue-400 to-cyan-400" },
    { emoji: "😤", label: "Frustrated", color: "from-purple-400 to-pink-400" },
    { emoji: "🙂", label: "Managing", color: "from-green-400 to-emerald-400" },
    { emoji: "😌", label: "Calm", color: "from-blue-300 to-indigo-300" },
  ];

  const handleSelect = (mood: string) => {
    setSelectedMood(mood);
    setTimeout(() => {
      onMoodSelected(mood);
      onClose();
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full mx-4"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-serif text-slate-900 mb-2">
            How are you feeling?
          </h3>
          <p className="text-sm text-slate-600">
            You have {openLoopsCount} open loops. Let's check in.
          </p>
        </div>

        <div className="grid grid-cols-5 gap-3 mb-6">
          {moods.map((mood) => (
            <motion.button
              key={mood.label}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelect(mood.label)}
              className={`relative flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
                selectedMood === mood.label
                  ? "bg-gradient-to-br " + mood.color + " shadow-lg"
                  : "bg-slate-50 hover:bg-slate-100"
              }`}
            >
              <span className="text-3xl">{mood.emoji}</span>
              <span className={`text-xs font-medium ${
                selectedMood === mood.label ? "text-white" : "text-slate-600"
              }`}>
                {mood.label}
              </span>
            </motion.button>
          ))}
        </div>

        <p className="text-xs text-center text-slate-500">
          This helps us understand your mental load better
        </p>
      </motion.div>
    </motion.div>
  );
}
