"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, MessageCircle, Lightbulb, CheckCircle2, Brain, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIProcessorProps {
  loopTitle: string;
  loopId: string;
  category: string;
  onClose: () => void;
  onProcessed: (decision: "act" | "shrink" | "wait" | "release", reasoning: string) => void;
}

const categoryInsights = {
  act: {
    color: "from-red-500 to-pink-500",
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-900",
    icon: "⚡",
    prompt: "This requires immediate action."
  },
  shrink: {
    color: "from-orange-500 to-amber-500",
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-900",
    icon: "🎯",
    prompt: "This can be broken into smaller steps."
  },
  wait: {
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-900",
    icon: "⏳",
    prompt: "This needs time or someone else's action."
  },
  release: {
    color: "from-purple-500 to-pink-500",
    bg: "bg-purple-50",
    border: "border-purple-200",
    text: "text-purple-900",
    icon: "🎈",
    prompt: "This may not need your mental energy."
  },
};

export function AIProcessor({ loopTitle, loopId, category, onClose, onProcessed }: AIProcessorProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<{
    decision: "act" | "shrink" | "wait" | "release";
    reasoning: string;
    actions: string[];
  } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const categoryData = categoryInsights[category as keyof typeof categoryInsights] || categoryInsights.wait;

  useEffect(() => {
    // Start conversation automatically
    startConversation();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startConversation = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/ai-process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "start",
          loopTitle,
          category,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessages([
          {
            role: "assistant",
            content: data.message,
          },
        ]);
      }
    } catch (error) {
      console.error("Error starting conversation:", error);
      setMessages([
        {
          role: "assistant",
          content: "Let's work through this together. Tell me more about what's on your mind with this loop?",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch("/api/ai-process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "continue",
          loopTitle,
          category,
          messages: [...messages, { role: "user", content: userMessage }],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);

        // Check if AI has enough info to suggest decision
        if (messages.length >= 2) {
          setShowSuggestions(true);
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm having trouble connecting. But based on what you've shared, what feels right to you?",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getSuggestion = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/ai-process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "suggest",
          loopTitle,
          category,
          messages,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAiSuggestion(data.suggestion);
      }
    } catch (error) {
      console.error("Error getting suggestion:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDecision = (decision: "act" | "shrink" | "wait" | "release", reasoning: string) => {
    onProcessed(decision, reasoning);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative w-full max-w-3xl max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`relative ${categoryData.bg} border-b ${categoryData.border} px-6 py-5`}>
          <div className="absolute inset-0 opacity-50">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0 0 0 / 0.05) 1px, transparent 0)`,
                backgroundSize: "24px 24px",
              }}
            />
          </div>
          <div className="relative flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                  }}
                  className="text-2xl"
                >
                  {categoryData.icon}
                </motion.div>
                <h2 className={`text-xl font-semibold ${categoryData.text}`}>
                  Let's Process This Loop
                </h2>
              </div>
              <p className="text-base font-serif text-slate-700 italic">"{loopTitle}"</p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-700 transition-colors hover:scale-110 active:scale-95"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[50vh] min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] ${
                    message.role === "user"
                      ? "bg-slate-900 text-white rounded-3xl rounded-tr-md"
                      : `${categoryData.bg} ${categoryData.text} rounded-3xl rounded-tl-md border ${categoryData.border}`
                  } px-5 py-3 shadow-sm`}
                >
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-2 mb-2 opacity-70">
                      <Brain className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">AI Partner</span>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className={`${categoryData.bg} ${categoryData.text} rounded-3xl rounded-tl-md border ${categoryData.border} px-5 py-3`}>
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                  <span className="text-sm">Thinking...</span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* AI Suggestion */}
        {aiSuggestion && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-6 mb-4 p-5 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl border border-purple-200 shadow-lg"
          >
            <div className="flex items-start gap-3 mb-3">
              <Lightbulb className="w-5 h-5 text-purple-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-purple-900 mb-1">My Recommendation</h3>
                <p className="text-sm text-purple-800 mb-3">{aiSuggestion.reasoning}</p>
                
                {aiSuggestion.actions.length > 0 && (
                  <div className="space-y-2 mb-4">
                    <p className="text-xs font-semibold text-purple-700 uppercase tracking-wide">Next Steps:</p>
                    {aiSuggestion.actions.map((action, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-purple-900">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                )}

                <Button
                  onClick={() => handleDecision(aiSuggestion.decision, aiSuggestion.reasoning)}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl shadow-lg shadow-purple-600/20 hover:shadow-purple-600/30"
                >
                  Apply This & Close Loop
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Input Area */}
        <div className="border-t border-slate-200 p-4 bg-slate-50/50">
          <form onSubmit={sendMessage} className="space-y-3">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Share your thoughts..."
                disabled={loading}
                className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all text-sm"
                autoFocus
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-medium transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-slate-900/20"
              >
                Send
              </button>
            </div>

            {showSuggestions && !aiSuggestion && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={getSuggestion}
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-full font-medium text-sm transition-all hover:scale-105 active:scale-95"
                >
                  <Lightbulb className="w-4 h-4" />
                  Get AI Recommendation
                </button>
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
