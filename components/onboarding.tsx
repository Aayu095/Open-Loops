"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, ArrowRight } from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem("hasSeenOnboarding");
    if (hasSeenOnboarding) {
      setShow(false);
      onComplete();
    }
  }, [onComplete]);

  const steps = [
    {
      title: "Welcome to Open Loops 👋",
      description: "Your mind runs invisible tabs in the background. Let's close them, one by one.",
      emoji: "🧠",
    },
    {
      title: "Just dump your thoughts",
      description: "No organizing. No categories. Type exactly as it comes to you—messy is fine.",
      emoji: "💭",
    },
    {
      title: "We'll help you process",
      description: "Each loop gets a category (ACT, SHRINK, WAIT, or RELEASE) to help you decide what to do.",
      emoji: "✨",
    },
    {
      title: "Close loops, feel lighter",
      description: "Mark items as resolved when you're ready. Watch your mental load decrease.",
      emoji: "🎯",
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem("hasSeenOnboarding", "true");
      setShow(false);
      onComplete();
    }
  };

  const handleSkip = () => {
    localStorage.setItem("hasSeenOnboarding", "true");
    setShow(false);
    onComplete();
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-2xl relative"
        >
          <button
            onClick={handleSkip}
            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div className="text-7xl mb-6">{steps[step].emoji}</div>
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">
                {steps[step].title}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                {steps[step].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === step ? "w-8 bg-slate-900" : "w-2 bg-slate-300"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6 py-3"
            >
              {step < steps.length - 1 ? (
                <>
                  Next <ArrowRight className="w-4 h-4 ml-2" />
                </>
              ) : (
                "Get Started"
              )}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
