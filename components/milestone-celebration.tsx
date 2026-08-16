"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Zap, Star, Target } from "lucide-react";
import { useEffect, useState } from "react";

interface MilestoneCelebrationProps {
  totalClosed: number;
}

export function MilestoneCelebration({ totalClosed }: MilestoneCelebrationProps) {
  const [showMilestone, setShowMilestone] = useState(false);
  const [milestone, setMilestone] = useState<number | null>(null);

  useEffect(() => {
    // Check if we hit a milestone
    const milestones = [5, 10, 25, 50, 100];
    const hitMilestone = milestones.find(m => m === totalClosed);
    
    if (hitMilestone) {
      setMilestone(hitMilestone);
      setShowMilestone(true);
      
      setTimeout(() => {
        setShowMilestone(false);
      }, 5000);
    }
  }, [totalClosed]);

  if (!showMilestone || !milestone) return null;

  const messages: Record<number, { title: string; message: string; icon: any }> = {
    5: {
      title: "First Five! 🎉",
      message: "You're building momentum. Your mind is already lighter.",
      icon: Star,
    },
    10: {
      title: "Double Digits! ⚡",
      message: "10 loops closed. That's 10 less things weighing on you.",
      icon: Zap,
    },
    25: {
      title: "Quarter Century! 🎯",
      message: "25 mental tabs closed. You're becoming a loop-closing pro.",
      icon: Target,
    },
    50: {
      title: "Half Hundred! 🏆",
      message: "50 loops resolved. You've mastered the art of mental clarity.",
      icon: Trophy,
    },
    100: {
      title: "Century Club! 👑",
      message: "100 loops closed. You're officially a clarity champion.",
      icon: Trophy,
    },
  };

  const data = messages[milestone] || messages[5];
  const Icon = data.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 50 }}
        className="fixed bottom-8 right-8 z-50 max-w-sm"
      >
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-2xl blur-xl opacity-75 animate-pulse" />
          
          {/* Card */}
          <div className="relative bg-white rounded-2xl p-6 shadow-2xl border-2 border-yellow-200">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {data.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {data.message}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-yellow-400 to-orange-400"
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700">
                    {milestone} loops!
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
