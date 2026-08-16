"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Plus, Sparkles, Zap, Mic } from "lucide-react";
import { TrendingUp, TrendingDown, Target, Brain, Calendar, Activity } from "lucide-react";
import { Confetti } from "@/components/confetti";
import { Onboarding } from "@/components/onboarding";
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts";
import { AIProcessor } from "@/components/ai-processor";
import { InsightsPanel } from "@/components/insights-panel";
import { getDaysSince, getLoopAgeBadge } from "@/lib/loop-utils";
import { BatchTriage } from "@/components/batch-triage";
import { CommitmentTracker, CommitmentReminder } from "@/components/commitment-tracker";
import { DailyWisdom } from "@/components/daily-wisdom";
import { MilestoneCelebration } from "@/components/milestone-celebration";
import { BreathingExercise } from "@/components/breathing-exercise";
import { MoodCheck } from "@/components/mood-check";
import { AnimatedBackground } from "@/components/animated-background";
import { ProgressRing } from "@/components/progress-ring";
import { StatsCard } from "@/components/stats-card";
import { VoiceInput } from "@/components/voice-input";

interface MentalLoadItem {
  id: string;
  title: string;
  description: string | null;
  isResolved: boolean;
  category: string | null;
  createdAt: string;
  resolvedAt: string | null;
  commitment?: {
    when: string;
    date: string;
    missedCount: number;
  };
}

const categoryStyles: Record<string, { bg: string; border: string; text: string; label: string; shadow: string; color: string }> = {
  act: { 
    bg: "bg-gradient-to-br from-red-100 to-pink-100", 
    border: "border-red-200/50", 
    text: "text-red-900", 
    label: "ACT",
    shadow: "shadow-red-500/10",
    color: "from-red-500 to-pink-500"
  },
  shrink: { 
    bg: "bg-gradient-to-br from-orange-100 to-amber-100", 
    border: "border-orange-200/50", 
    text: "text-orange-900", 
    label: "SHRINK",
    shadow: "shadow-orange-500/10",
    color: "from-orange-500 to-amber-500"
  },
  wait: { 
    bg: "bg-gradient-to-br from-blue-100 to-cyan-100", 
    border: "border-blue-200/50", 
    text: "text-blue-900", 
    label: "WAIT",
    shadow: "shadow-blue-500/10",
    color: "from-blue-500 to-cyan-500"
  },
  release: { 
    bg: "bg-gradient-to-br from-purple-100 to-pink-100", 
    border: "border-purple-200/50", 
    text: "text-purple-900", 
    label: "RELEASE",
    shadow: "shadow-purple-500/10",
    color: "from-purple-500 to-pink-500"
  },
};

const encouragingMessages = [
  "One less thing to carry 🎈",
  "Your mind just got lighter ✨",
  "That's progress! Keep going 💪",
  "Loop closed. Well done! 🎯",
  "Feeling clearer already? 🌟",
  "Another win! You're doing great 🌈",
];

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [items, setItems] = useState<MentalLoadItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [encouragement, setEncouragement] = useState("");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [draft, setDraft] = useState("");
  const [processingLoopId, setProcessingLoopId] = useState<string | null>(null);
  const [showBatchTriage, setShowBatchTriage] = useState(false);
  const [showCommitmentFor, setShowCommitmentFor] = useState<string | null>(null);
  const [showBreathing, setShowBreathing] = useState(false);
  const [showMoodCheck, setShowMoodCheck] = useState(false);
  const [currentMood, setCurrentMood] = useState<string | null>(null);
  const [showVoiceInput, setShowVoiceInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Demo mode is ONLY active when explicitly set via URL or localStorage flag
  // NOT just based on authentication status
  const isDemoMode = () => {
    if (typeof window === 'undefined') return false;
    const urlParams = new URLSearchParams(window.location.search);
    const isDemoParam = urlParams.get('demo') === 'true';
    const demoFlag = localStorage.getItem("demoMode") === "true";
    return isDemoParam || demoFlag;
  };

  // Clear demo flag when user signs in to prevent bleeding
  useEffect(() => {
    if (session?.user?.email) {
      // User is authenticated - clear any demo mode flags
      localStorage.removeItem("demoMode");
      localStorage.removeItem("demoMentalLoadItems");
    }
  }, [session]);

  // Helper to get the correct storage key based on ACTUAL demo mode
  const getStorageKey = () => isDemoMode() ? "demoMentalLoadItems" : "mentalLoadItems";

  // Exit demo mode handler - Clear demo data and return to landing page
  const exitDemoMode = () => {
    // Clear ALL demo-related data
    localStorage.removeItem("demoMode");
    localStorage.removeItem("demoMentalLoadItems");
    
    // Clear items from state
    setItems([]);
    
    // Redirect to landing page (not dashboard)
    router.push('/');
  };

  useEffect(() => {
    // Show onboarding on first visit for everyone
    const hasSeenOnboarding = localStorage.getItem("hasSeenOnboarding");
    if (!hasSeenOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  useEffect(() => {
    // Authenticated users: fetch from API only
    if (session?.user?.email) {
      fetchItems();
      return;
    }
    
    // Non-authenticated users: Check for explicit demo mode
    const urlParams = new URLSearchParams(window.location.search);
    const isDemoParam = urlParams.get('demo') === 'true';
    const demoFlag = localStorage.getItem("demoMode") === "true";
    
    // Only load demo data if explicitly in demo mode
    if (isDemoParam || demoFlag) {
      const demoItems = localStorage.getItem("demoMentalLoadItems");
      if (demoItems) {
        setItems(JSON.parse(demoItems));
      } else {
        setItems([]); // No demo data, start fresh
      }
    } else {
      // Normal mode (not authenticated, not demo): load from mentalLoadItems
      const savedItems = localStorage.getItem("mentalLoadItems");
      if (savedItems) {
        setItems(JSON.parse(savedItems));
      } else {
        setItems([]); // Start fresh if no saved items
      }
    }
  }, [session]);

  // Auto-save draft
  useEffect(() => {
    if (title) {
      localStorage.setItem("loopDraft", title);
      setDraft("Draft saved");
      const timer = setTimeout(() => setDraft(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [title]);

  // Load draft on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem("loopDraft");
    if (savedDraft && !title) {
      setTitle(savedDraft);
    }
  }, []);

  // Removed keyboard shortcuts to prevent interference with typing

  const fetchItems = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/mental-loads");
      if (response.ok) {
        const data = await response.json();
        setItems(data);
      } else if (response.status === 401) {
        // User not authenticated - clear any stale data
        setItems([]);
      }
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      // For demo mode, use localStorage
      if (!session?.user?.email) {
        const newItem: MentalLoadItem = {
          id: Date.now().toString(),
          title: title.trim(),
          description: null,
          isResolved: false,
          category: ["act", "shrink", "wait", "release"][Math.floor(Math.random() * 4)],
          createdAt: new Date().toISOString(),
          resolvedAt: null,
        };
        
        const updatedItems = [newItem, ...items];
        setItems(updatedItems);
        localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));
        
        setTitle("");
        localStorage.removeItem("loopDraft");
        setShowInput(false);
        setEncouragement("Loop added! We'll help you process it.");
        setTimeout(() => setEncouragement(""), 3000);
        setLoading(false);
        return;
      }

      // API mode for authenticated users
      const response = await fetch("/api/mental-loads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          category: ["act", "shrink", "wait", "release"][Math.floor(Math.random() * 4)],
        }),
      });

      if (response.ok) {
        const newItem = await response.json();
        setItems([newItem, ...items]);
        setTitle("");
        localStorage.removeItem("loopDraft");
        setShowInput(false);

        setEncouragement("Loop added! We'll help you process it.");
        setTimeout(() => setEncouragement(""), 3000);
      }
    } catch (error) {
      console.error("Error adding item:", error);
      setEncouragement("Oops! Something went wrong. Try again?");
      setTimeout(() => setEncouragement(""), 3000);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleResolved = async (id: string, isResolved: boolean) => {
    try {
      // For demo mode, use localStorage
      if (!session?.user?.email) {
        const updatedItems = items.map((item) =>
          item.id === id
            ? { ...item, isResolved: !isResolved, resolvedAt: !isResolved ? new Date().toISOString() : null }
            : item
        );
        setItems(updatedItems);
        localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));

        if (!isResolved) {
          setShowConfetti(true);
          const randomMessage = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
          setEncouragement(randomMessage);
          
          setTimeout(() => {
            setShowConfetti(false);
            setEncouragement("");
          }, 3000);
        }
        return;
      }

      // API mode for authenticated users
      const response = await fetch(`/api/mental-loads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isResolved: !isResolved }),
      });

      if (response.ok) {
        const updatedItem = await response.json();
        setItems(items.map((item) => (item.id === id ? updatedItem : item)));

        if (!isResolved) {
          setShowConfetti(true);
          const randomMessage = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
          setEncouragement(randomMessage);
          
          setTimeout(() => {
            setShowConfetti(false);
            setEncouragement("");
          }, 3000);
        }
      }
    } catch (error) {
      console.error("Error updating item:", error);
    }
  };

  const handleDeleteItem = async (id: string) => {
    try {
      // For demo mode, use localStorage
      if (!session?.user?.email) {
        const updatedItems = items.filter((item) => item.id !== id);
        setItems(updatedItems);
        localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));
        return;
      }

      // API mode for authenticated users
      const response = await fetch(`/api/mental-loads/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setItems(items.filter((item) => item.id !== id));
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const handleAIProcessed = (
    loopId: string,
    decision: "act" | "shrink" | "wait" | "release",
    reasoning: string
  ) => {
    // Update the loop with AI insights
    const updatedItems = items.map((item) =>
      item.id === loopId
        ? {
            ...item,
            category: decision,
            description: reasoning,
          }
        : item
    );
    setItems(updatedItems);
    
    // Save to localStorage for demo mode
    if (!session?.user?.email) {
      localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));
    }

    // Show success message
    setEncouragement("✨ AI helped you process this loop!");
    setTimeout(() => setEncouragement(""), 3000);

    setProcessingLoopId(null);

    // If decision is ACT, ask for commitment
    if (decision === "act") {
      setShowCommitmentFor(loopId);
    }
  };

  const handleBatchDecision = (
    loopId: string,
    decision: "act" | "shrink" | "wait" | "release" | "process"
  ) => {
    if (decision === "process") {
      setShowBatchTriage(false);
      setProcessingLoopId(loopId);
      return;
    }

    // Update loop category
    const updatedItems = items.map((item) =>
      item.id === loopId ? { ...item, category: decision } : item
    );
    setItems(updatedItems);

    // Save to localStorage
    if (!session?.user?.email) {
      localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));
    }

    // If ACT, ask for commitment
    if (decision === "act") {
      setShowCommitmentFor(loopId);
    }
  };

  const handleCommitment = (
    loopId: string,
    when: "today" | "tomorrow" | "this-week"
  ) => {
    const now = new Date();
    let commitmentDate = new Date();

    if (when === "today") {
      commitmentDate = now;
    } else if (when === "tomorrow") {
      commitmentDate = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    } else {
      commitmentDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    }

    const updatedItems = items.map((item) =>
      item.id === loopId
        ? {
            ...item,
            commitment: {
              when,
              date: commitmentDate.toISOString(),
              missedCount: 0,
            },
          }
        : item
    );

    setItems(updatedItems);

    if (!session?.user?.email) {
      localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));
    }

    setShowCommitmentFor(null);
    setEncouragement(`Great! See you ${when === "today" ? "today" : when === "tomorrow" ? "tomorrow" : "this week"}! 📅`);
    setTimeout(() => setEncouragement(""), 3000);
  };

  const handleCommitmentComplete = (loopId: string) => {
    handleToggleResolved(loopId, false);
  };

  const handleCommitmentPostpone = (loopId: string) => {
    const updatedItems = items.map((item) => {
      if (item.id === loopId && item.commitment) {
        return {
          ...item,
          commitment: {
            ...item.commitment,
            missedCount: item.commitment.missedCount + 1,
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          },
        };
      }
      return item;
    });

    setItems(updatedItems);

    if (!session?.user?.email) {
      localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));
    }
  };

  const handleCommitmentRelease = (loopId: string) => {
    const updatedItems = items.map((item) =>
      item.id === loopId
        ? { ...item, category: "release", commitment: undefined }
        : item
    );

    setItems(updatedItems);

    if (!session?.user?.email) {
      localStorage.setItem(getStorageKey(), JSON.stringify(updatedItems));
    }

    setEncouragement("Sometimes letting go is the right move 🎈");
    setTimeout(() => setEncouragement(""), 3000);
  };

  const unresolvedItems = items.filter((item) => !item.isResolved);
  const unresolvedCount = unresolvedItems.length;
  const totalResolved = items.filter((item) => item.isResolved).length;

  // Handler for mood selection
  const handleMoodSelected = (mood: string) => {
    setCurrentMood(mood);
    localStorage.setItem("lastMoodCheck", new Date().toDateString());
    localStorage.setItem("currentMood", mood);
    
    // Show encouraging message based on mood
    const messages: Record<string, string> = {
      "Overwhelmed": "I hear you. Let's tackle this together. Maybe start with Quick Triage? ⚡",
      "Tired": "That's okay. Rest is important too. Want to try a breathing exercise? 🫁",
      "Frustrated": "I get it. Sometimes things pile up. Let's work through this step by step. 💪",
      "Managing": "You're doing great! Keep going at your own pace. 🌟",
      "Calm": "Wonderful! You've got this under control. ✨",
    };
    
    setEncouragement(messages[mood] || "Thanks for checking in! 💙");
    setTimeout(() => setEncouragement(""), 5000);
  };

  // Auto-show mood check when overwhelmed
  useEffect(() => {
    if (unresolvedCount >= 5) {
      const lastMoodCheck = localStorage.getItem("lastMoodCheck");
      const today = new Date().toDateString();
      
      if (lastMoodCheck !== today) {
        const timer = setTimeout(() => {
          setShowMoodCheck(true);
        }, 3000); // Show after 3 seconds
        
        return () => clearTimeout(timer);
      }
    }
  }, [unresolvedCount]);

  // Check for overdue commitments
  const now = new Date();
  const overdueCommitments = unresolvedItems
    .filter((item) => {
      if (!item.commitment) return false;
      const commitmentDate = new Date(item.commitment.date);
      return commitmentDate <= now;
    })
    .map((item) => ({
      loopId: item.id,
      loopTitle: item.title,
      when: item.commitment!.when,
      missedCount: item.commitment!.missedCount,
    }));

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        >
          <Sparkles className="w-8 h-8 text-slate-400" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Demo Mode Banner - Calm styling, Exit button only */}
      {!session?.user?.email && (
        typeof window !== 'undefined' && 
        (new URLSearchParams(window.location.search).get('demo') === 'true' || 
         localStorage.getItem("demoMode") === "true")
      ) && (
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-100 via-blue-50 to-purple-50 border-b border-slate-200 text-slate-700 px-6 py-3 shadow-sm"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-slate-500" />
              <span className="text-sm font-medium text-slate-700">Demo Mode</span>
              <span className="text-xs text-slate-500">Exploring with sample data</span>
            </div>
            <button
              onClick={exitDemoMode}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors"
            >
              Exit Demo
            </button>
          </div>
        </motion.div>
      )}
      
      {/* Confetti */}
      <Confetti trigger={showConfetti} />

      {/* Onboarding */}
      {showOnboarding && (
        <Onboarding onComplete={() => setShowOnboarding(false)} />
      )}

      {/* Keyboard Shortcuts Helper */}
      <KeyboardShortcuts />

      {/* Encouragement Toast */}
      <AnimatePresence>
        {encouragement && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/90 backdrop-blur-xl rounded-full px-6 py-3 shadow-2xl border border-slate-200"
          >
            <p className="text-slate-900 font-medium">{encouragement}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className={`relative z-10 px-6 md:px-12 py-6 flex items-center justify-between ${
        !session?.user?.email && (
          typeof window !== 'undefined' && 
          (new URLSearchParams(window.location.search).get('demo') === 'true' || 
           localStorage.getItem("demoMode") === "true")
        ) ? 'mt-14' : ''
      }`}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xs font-semibold text-slate-600 tracking-[0.3em] uppercase"
        >
          Open Loops
        </motion.div>
        <div className="flex items-center gap-4">
          {/* Mood Check Button */}
          {unresolvedCount >= 1 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setShowMoodCheck(true)}
              className="hidden md:flex items-center gap-2 bg-pink-50 hover:bg-pink-100 text-pink-700 px-4 py-2 rounded-full border border-pink-200 transition-colors"
              title="How are you feeling?"
            >
              <span className="text-lg">❤️</span>
              <span className="text-sm font-medium">Check-in</span>
            </motion.button>
          )}
          
          {/* Breathing Exercise Button */}
          {unresolvedCount >= 1 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setShowBreathing(true)}
              className="hidden md:flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-full border border-blue-200 transition-colors"
              title="Take a breath"
            >
              <span className="text-lg">🫁</span>
              <span className="text-sm font-medium">Breathe</span>
            </motion.button>
          )}
          
          {totalResolved > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden md:flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200"
            >
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-slate-700">
                {totalResolved} closed
              </span>
            </motion.div>
          )}
          {session?.user?.email && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => signOut()}
                className="text-slate-600 hover:text-slate-900 font-medium"
              >
                Sign Out
              </Button>
            </motion.div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Milestone Celebration */}
        <MilestoneCelebration totalClosed={totalResolved} />
        
        {/* Visual Stats Dashboard */}
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Main Clarity Score with Progress Ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="lg:col-span-1"
              >
                <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/50 shadow-xl transition-all duration-300 h-full flex flex-col items-center justify-center">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-3xl opacity-0 blur-xl transition-opacity" />
                  
                  <ProgressRing progress={items.length > 0 ? (totalResolved / items.length) * 100 : 0} size={140}>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">
                        {items.length > 0 ? Math.round((totalResolved / items.length) * 100) : 0}%
                      </div>
                      <div className="text-xs text-slate-600 font-medium mt-1">
                        Clarity
                      </div>
                    </div>
                  </ProgressRing>
                  
                  <div className="mt-6 text-center">
                    <div className="text-sm font-medium text-slate-700">
                      {totalResolved} of {items.length} loops closed
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Quick Stats Grid */}
              <div className="lg:col-span-2 grid grid-cols-2 gap-6">
                <StatsCard
                  icon={Target}
                  label="Open Loops"
                  value={unresolvedCount}
                  change={unresolvedCount > 5 ? "High" : unresolvedCount > 2 ? "Medium" : "Low"}
                  gradient="from-red-200 to-pink-200"
                  delay={0.1}
                />
                
                <StatsCard
                  icon={Zap}
                  label="Closed Today"
                  value={totalResolved}
                  change={totalResolved > 0 ? `+${totalResolved}` : "—"}
                  gradient="from-emerald-200 to-teal-200"
                  delay={0.2}
                />
                
                <StatsCard
                  icon={Brain}
                  label="Mental Load"
                  value={unresolvedCount > 10 ? "Heavy" : unresolvedCount > 5 ? "Moderate" : "Light"}
                  gradient="from-purple-200 to-pink-200"
                  delay={0.3}
                />
                
                <StatsCard
                  icon={Activity}
                  label="Streak"
                  value={totalResolved > 0 ? `${Math.min(totalResolved, 7)}d` : "0d"}
                  change={totalResolved > 0 ? "Active" : "Start now"}
                  gradient="from-blue-200 to-cyan-200"
                  delay={0.4}
                />
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Header Text - Single unified section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          {unresolvedCount === 0 && items.length > 0 ? (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
              >
                <Sparkles className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-4">
                your mind is clear.
              </h1>
              <p className="text-xl text-slate-600 font-light">
                no open loops. nothing to carry. ✨
              </p>
            </>
          ) : unresolvedCount > 0 && items.length > 0 ? (
            <>
              <h2 className="text-3xl md:text-4xl font-serif text-slate-700 italic mb-2">
                {unresolvedCount === 1 ? "One more loop to close" : `${unresolvedCount} loops need attention`}
              </h2>
              <p className="text-lg text-slate-600 font-light">
                {unresolvedCount <= 2 
                  ? "Almost there! You're doing great."
                  : "Let's tackle them one by one."}
              </p>
            </>
          ) : (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
              >
                <Sparkles className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-serif text-slate-900 mb-4">
                ready to unload?
              </h1>
              <p className="text-xl text-slate-600 font-light">
                let's close those invisible tabs.
              </p>
            </>
          )}
        </motion.div>

        {/* Daily Wisdom Quote */}
        {items.length > 0 && <DailyWisdom />}

        {/* Insights Panel */}
        {items.length > 0 && <InsightsPanel items={items} />}

        {/* Commitment Reminders */}
        {overdueCommitments.length > 0 && (
          <CommitmentReminder
            commitments={overdueCommitments}
            onComplete={handleCommitmentComplete}
            onPostpone={handleCommitmentPostpone}
            onRelease={handleCommitmentRelease}
          />
        )}

        {/* Quick Actions */}
        {unresolvedCount >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-8"
          >
            <button
              onClick={() => setShowBatchTriage(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <Zap className="w-5 h-5" />
              <span>Quick Triage ({unresolvedCount} loops)</span>
            </button>
          </motion.div>
        )}

        {/* Add New Loop */}
        {!showInput ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center mb-16"
          >
            <button
              onClick={() => setShowInput(true)}
              className="group relative inline-flex items-center gap-3 bg-white hover:bg-slate-50 text-slate-900 font-medium px-8 py-4 rounded-full border-2 border-slate-200 hover:border-slate-300 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 transition-all duration-300 hover:scale-105 active:scale-100"
            >
              <Plus className="w-5 h-5" />
              <span>add a loop</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="max-w-3xl mx-auto mb-16"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl" />
              
              <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-slate-200/50 shadow-2xl">
                <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6">
                  What's still running<br className="hidden md:block" /> in the background?
                </h2>
                <form onSubmit={handleAddItem} className="space-y-4">
                  <div className="relative">
                    <Textarea
                      placeholder="type it exactly as it comes to you... messy is fine"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      disabled={loading}
                      className="min-h-40 text-base bg-white border-2 border-slate-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-400/20 rounded-2xl resize-none"
                      autoFocus
                      maxLength={500}
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-3">
                      {draft && (
                        <span className="text-xs text-green-600 font-medium">{draft}</span>
                      )}
                      <span className="text-xs text-slate-400">
                        {title.length}/500
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 italic flex items-center justify-between">
                    <span>no organizing. no categories. just dump it.</span>
                    <button
                      type="button"
                      onClick={() => setShowVoiceInput(true)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors"
                    >
                      <Mic className="w-4 h-4" />
                      <span>or speak instead</span>
                    </button>
                  </p>
                  <div className="flex gap-3 justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setShowInput(false);
                        setTitle("");
                        localStorage.removeItem("loopDraft");
                      }}
                      disabled={loading}
                      className="text-slate-600 hover:text-slate-900"
                    >
                      cancel
                    </Button>
                    <button
                      type="submit"
                      disabled={loading || !title.trim()}
                      className="group relative inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3 rounded-full shadow-lg shadow-slate-900/20 hover:shadow-slate-900/30 transition-all duration-300 hover:scale-105 active:scale-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          >
                            <Sparkles className="w-4 h-4" />
                          </motion.div>
                          analyzing...
                        </>
                      ) : (
                        <>
                          make sense of this
                          <motion.span
                            animate={{ x: [0, 3, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                          >
                            →
                          </motion.span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        )}

        {/* Loops Grid - Optimized for performance */}
        {unresolvedItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
            {unresolvedItems.map((item) => {
              const categoryData = categoryStyles[item.category || "wait"];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ 
                    duration: 0.2,
                    layout: { duration: 0.2 }
                  }}
                  className="group"
                >
                  <div className={`relative bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-7 border-2 ${categoryData.border} shadow-lg hover:shadow-xl transition-shadow duration-300 h-full`}>
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`${categoryData.bg} ${categoryData.text} text-xs font-bold px-3 py-1 rounded-full tracking-wider`}>
                            {categoryData.label}
                          </span>
                          {(() => {
                            const ageBadge = getLoopAgeBadge(item.createdAt);
                            return (
                              <span className={`text-xs px-2.5 py-0.5 rounded-full ${ageBadge.color} bg-white/90 border border-current/30 font-medium`}>
                                {ageBadge.emoji} {ageBadge.text}
                              </span>
                            );
                          })()}
                        </div>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-slate-400 hover:text-red-600 p-1 rounded-full hover:bg-red-50"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <h3 className="text-xl md:text-2xl font-serif text-slate-900 mb-3 leading-snug">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 mb-5">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                        <p className="text-xs text-slate-500 font-medium">
                          {new Date(item.createdAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setProcessingLoopId(item.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-purple-700 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 rounded-xl border border-purple-200 hover:border-purple-300 transition-colors duration-200"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>AI Process</span>
                        </button>
                        
                        <button
                          onClick={() => handleToggleResolved(item.id, item.isResolved)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-green-700 bg-green-50 hover:bg-green-100 rounded-xl border border-green-200 hover:border-green-300 transition-colors duration-200"
                        >
                          <Check className="w-4 h-4" />
                          <span>Close</span>
                        </button>
                      </div>

                      {/* Commitment Tracker */}
                      {showCommitmentFor === item.id && item.category === "act" && (
                        <div className="mt-4">
                          <CommitmentTracker
                            loopTitle={item.title}
                            onCommit={(when) => handleCommitment(item.id, when)}
                            onSkip={() => setShowCommitmentFor(null)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : showInput ? null : items.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut"
              }}
              className="text-8xl mb-8"
            >
              💭
            </motion.div>
            <p className="text-3xl md:text-4xl font-serif text-slate-600 mb-6 leading-relaxed">
              your canvas is blank.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              When you're ready, dump your thoughts here.<br />
              No judgment. No pressure. Just clarity.
            </p>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-3xl md:text-4xl font-serif text-slate-600 mb-6 italic leading-relaxed">
              one less tab.<br />
              one less tab.<br />
              one less tab.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              You don't carry everything.<br />
              You just decided what didn't need<br className="hidden md:block" /> to live in your head anymore.
            </p>
          </motion.div>
        )}

        {/* Resolved Items */}
        {items.filter((item) => item.isResolved).length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-24 border-t border-slate-200 pt-16"
          >
            <h2 className="text-3xl font-serif text-slate-500 text-center mb-10 italic">
              closed loops ({totalResolved})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {items
                .filter((item) => item.isResolved)
                .map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white/40 rounded-2xl p-4 border border-slate-100 opacity-50 hover:opacity-70 transition-opacity group"
                  >
                    <p className="text-sm text-slate-600 line-through">
                      {item.title}
                    </p>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="mt-2 text-xs text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      remove
                    </button>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        )}
      </main>

      <div className="relative z-10 text-center py-8 text-xs text-slate-400">
        <p>Made with calm in mind</p>
      </div>

      {/* AI Processor Modal */}
      <AnimatePresence>
        {processingLoopId && (
          <AIProcessor
            loopTitle={items.find((item) => item.id === processingLoopId)?.title || ""}
            loopId={processingLoopId}
            category={items.find((item) => item.id === processingLoopId)?.category || "wait"}
            onClose={() => setProcessingLoopId(null)}
            onProcessed={(decision, reasoning) =>
              handleAIProcessed(processingLoopId, decision, reasoning)
            }
          />
        )}
      </AnimatePresence>

      {/* Batch Triage Modal */}
      <AnimatePresence>
        {showBatchTriage && (
          <BatchTriage
            loops={unresolvedItems}
            onClose={() => setShowBatchTriage(false)}
            onDecision={handleBatchDecision}
          />
        )}
      </AnimatePresence>

      {/* Breathing Exercise Modal */}
      <AnimatePresence>
        {showBreathing && (
          <BreathingExercise onClose={() => setShowBreathing(false)} />
        )}
      </AnimatePresence>

      {/* Mood Check Modal */}
      <AnimatePresence>
        {showMoodCheck && (
          <MoodCheck
            openLoopsCount={unresolvedCount}
            onClose={() => setShowMoodCheck(false)}
            onMoodSelected={handleMoodSelected}
          />
        )}
      </AnimatePresence>

      {/* Voice Input Modal */}
      <VoiceInput
        isOpen={showVoiceInput}
        onClose={() => setShowVoiceInput(false)}
        onTranscript={(text) => {
          setTitle(text);
          setShowVoiceInput(false);
          if (!showInput) {
            setShowInput(true);
          }
        }}
      />
    </div>
  );
}
