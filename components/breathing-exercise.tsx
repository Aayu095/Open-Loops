"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Wind } from "lucide-react";
import { useState, useEffect } from "react";

interface BreathingExerciseProps {
  onClose: () => void;
}

export function BreathingExercise({ onClose }: BreathingExerciseProps) {
  const [phase, setPhase] = useState<"breathe-in" | "hold" | "breathe-out">("breathe-in");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const phases = [
      { name: "breathe-in", duration: 4000 },
      { name: "hold", duration: 4000 },
      { name: "breathe-out", duration: 6000 },
    ];

    let currentPhaseIndex = 0;
    
    const cyclePhase = () => {
      const nextIndex = (currentPhaseIndex + 1) % phases.length;
      setPhase(phases[nextIndex].name as any);
      currentPhaseIndex = nextIndex;
      
      if (nextIndex === 0) {
        setCount(c => c + 1);
      }
    };

    const timer = setInterval(cyclePhase, phases[currentPhaseIndex].duration);
    return () => clearInterval(timer);
  }, [phase]);

  const messages = {
    "breathe-in": "Breathe in deeply...",
    "hold": "Hold it...",
    "breathe-out": "Breathe out slowly...",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12 shadow-2xl max-w-md w-full mx-4"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center">
          <Wind className="w-12 h-12 text-blue-500 mx-auto mb-6" />
          
          <h3 className="text-2xl font-serif text-slate-900 mb-8">
            Take a breath
          </h3>

          <div className="relative flex items-center justify-center h-64 mb-8">
            <motion.div
              animate={{
                scale: phase === "breathe-in" ? 2 : phase === "hold" ? 2 : 1,
                opacity: phase === "breathe-in" ? 0.8 : phase === "hold" ? 0.8 : 0.4,
              }}
              transition={{
                duration: phase === "breathe-in" ? 4 : phase === "hold" ? 0 : 6,
                ease: "easeInOut",
              }}
              className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 blur-2xl"
            />
            
            <motion.div
              animate={{
                scale: phase === "breathe-in" ? 1.5 : phase === "hold" ? 1.5 : 1,
              }}
              transition={{
                duration: phase === "breathe-in" ? 4 : phase === "hold" ? 0 : 6,
                ease: "easeInOut",
              }}
              className="relative z-10 w-24 h-24 rounded-full bg-white border-4 border-blue-400 shadow-xl flex items-center justify-center"
            >
              <p className="text-3xl font-light text-blue-600">
                {phase === "breathe-in" ? "↑" : phase === "hold" ? "•" : "↓"}
              </p>
            </motion.div>
          </div>

          <p className="text-xl font-medium text-slate-700 mb-2">
            {messages[phase]}
          </p>

          <p className="text-sm text-slate-500">
            {count > 0 && `${count} cycle${count > 1 ? 's' : ''} complete`}
          </p>
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Click anywhere to close
        </p>
      </motion.div>
    </motion.div>
  );
}
