"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Check, Clock, Trash2, MessageCircle } from "lucide-react";
import { useState } from "react";

interface MentalLoadItem {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  createdAt: string;
}

interface BatchTriageProps {
  loops: MentalLoadItem[];
  onClose: () => void;
  onDecision: (loopId: string, decision: "act" | "shrink" | "wait" | "release" | "process") => void;
}

export function BatchTriage({ loops, onClose, onDecision }: BatchTriageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [triaged, setTriaged] = useState<string[]>([]);

  const currentLoop = loops[currentIndex];
  const progress = Math.round(((triaged.length) / loops.length) * 100);

  const handleDecision = (decision: "act" | "shrink" | "wait" | "release" | "process") => {
    onDecision(currentLoop.id, decision);
    setTriaged([...triaged, currentLoop.id]);
    
    if (currentIndex < loops.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // All done!
      setTimeout(() => onClose(), 1000);
    }
  };

  if (!currentLoop) {
    return null;
  }

  const isLastLoop = currentIndex === loops.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold">Quick Triage</h2>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-white/20 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-white"
              />
            </div>
            <span className="text-sm font-medium">
              {triaged.length}/{loops.length}
            </span>
          </div>
        </div>

        {/* Current Loop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentLoop.id}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="p-8"
          >
            <div className="mb-6">
              <div className="inline-block px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-600 mb-3">
                Loop #{currentIndex + 1}
              </div>
              <h3 className="text-2xl font-serif text-slate-900 mb-2">
                {currentLoop.title}
              </h3>
              {currentLoop.description && (
                <p className="text-slate-600">{currentLoop.description}</p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-700 mb-4">
                What should you do with this?
              </p>

              <button
                onClick={() => handleDecision("act")}
                className="w-full flex items-center justify-between p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white">
                    ⚡
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-red-900">ACT Now</div>
                    <div className="text-xs text-red-700">Do it today</div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-red-600" />
              </button>

              <button
                onClick={() => handleDecision("shrink")}
                className="w-full flex items-center justify-between p-4 bg-orange-50 hover:bg-orange-100 border-2 border-orange-200 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                    🎯
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-orange-900">SHRINK It</div>
                    <div className="text-xs text-orange-700">Break into steps</div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-orange-600" />
              </button>

              <button
                onClick={() => handleDecision("wait")}
                className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
                    ⏳
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-blue-900">WAIT</div>
                    <div className="text-xs text-blue-700">Someone else or time</div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-blue-600" />
              </button>

              <button
                onClick={() => handleDecision("release")}
                className="w-full flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 border-2 border-purple-200 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white">
                    🎈
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-purple-900">RELEASE</div>
                    <div className="text-xs text-purple-700">Let it go</div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-purple-600" />
              </button>

              <button
                onClick={() => handleDecision("process")}
                className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 border-2 border-slate-200 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-10 h-10 text-slate-600" />
                  <div className="text-left">
                    <div className="font-semibold text-slate-900">Need Help</div>
                    <div className="text-xs text-slate-600">Process with AI</div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Completion Message */}
        {isLastLoop && triaged.length === loops.length - 1 && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <div className="text-6xl mb-4">✨</div>
              <h3 className="text-2xl font-serif text-slate-900 mb-2">
                All Done!
              </h3>
              <p className="text-slate-600">
                You've triaged all {loops.length} loops
              </p>
            </motion.div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
