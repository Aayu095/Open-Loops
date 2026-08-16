"use client";

import { motion } from "framer-motion";
import { TrendingUp, Target, Lightbulb, Calendar } from "lucide-react";

interface MentalLoadItem {
  id: string;
  title: string;
  category: string | null;
  createdAt: string;
  isResolved: boolean;
  resolvedAt: string | null;
}

interface InsightsPanelProps {
  items: MentalLoadItem[];
}

export function InsightsPanel({ items }: InsightsPanelProps) {
  // Calculate metrics
  const allLoops = items.length;
  const closedLoops = items.filter((item) => item.isResolved);
  const openLoops = items.filter((item) => !item.isResolved);

  // Clarity Score: % of loops closed
  const clarityScore = allLoops > 0 ? Math.round((closedLoops.length / allLoops) * 100) : 0;

  // Weekly stats
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const closedThisWeek = closedLoops.filter(
    (item) => item.resolvedAt && new Date(item.resolvedAt) >= weekAgo
  );

  // Pattern detection (need at least 5 closed loops)
  const getPatternInsight = () => {
    if (closedLoops.length < 5) return null;

    // Count by category
    const categoryCounts: Record<string, number> = {};
    closedLoops.forEach((item) => {
      const cat = item.category || "unknown";
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    const sortedCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
    const [topCategory, topCount] = sortedCategories[0];

    // Check for common keywords in titles
    const keywords = ["reply", "email", "message", "decide", "call", "book", "fix"];
    const keywordCounts: Record<string, number> = {};
    
    closedLoops.forEach((item) => {
      const titleLower = item.title.toLowerCase();
      keywords.forEach((keyword) => {
        if (titleLower.includes(keyword)) {
          keywordCounts[keyword] = (keywordCounts[keyword] || 0) + 1;
        }
      });
    });

    const sortedKeywords = Object.entries(keywordCounts)
      .filter(([_, count]) => count >= 3)
      .sort((a, b) => b[1] - a[1]);

    if (sortedKeywords.length > 0) {
      const [keyword, count] = sortedKeywords[0];
      return {
        type: "keyword",
        message: `${count} of your loops involve "${keyword}"`,
        suggestion: getSuggestionForKeyword(keyword),
      };
    }

    if (topCount >= closedLoops.length * 0.4) {
      return {
        type: "category",
        message: `${topCount} of ${closedLoops.length} closed loops are ${topCategory.toUpperCase()}`,
        suggestion: getSuggestionForCategory(topCategory),
      };
    }

    return null;
  };

  const getSuggestionForKeyword = (keyword: string): string => {
    const suggestions: Record<string, string> = {
      reply: "Try setting a daily 'inbox time' to batch all responses",
      email: "Consider email batching instead of responding immediately",
      message: "Set specific times for checking and responding to messages",
      decide: "Use the 2-minute rule: if it takes <2min to decide, do it now",
      call: "Block calendar time for calls instead of letting them pile up",
      book: "Keep a running list and batch-book things once a week",
      fix: "Create a 'fix-it' day to handle multiple small repairs at once",
    };
    return suggestions[keyword] || "Consider if there's a pattern you can streamline";
  };

  const getSuggestionForCategory = (category: string): string => {
    const suggestions: Record<string, string> = {
      act: "You're action-oriented! Consider if you're taking on too much that could be delegated",
      shrink: "Breaking things down works for you. Keep using this strategy!",
      wait: "Many loops depend on others. Can you follow up proactively instead of waiting?",
      release: "You're learning to let go. That's powerful for mental clarity!",
    };
    return suggestions[category] || "";
  };

  const pattern = getPatternInsight();

  // Don't show if no loops yet
  if (allLoops === 0) return null;

  // Check if score improved (compare with last week's data)
  const getScoreTrend = () => {
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    const closedLastWeek = closedLoops.filter(
      (item) =>
        item.resolvedAt &&
        new Date(item.resolvedAt) >= twoWeeksAgo &&
        new Date(item.resolvedAt) < weekAgo
    );

    const openLastWeek = items.filter(
      (item) =>
        new Date(item.createdAt) >= twoWeeksAgo &&
        new Date(item.createdAt) < weekAgo &&
        !item.isResolved
    );

    const totalLastWeek = closedLastWeek.length + openLastWeek.length;
    const lastWeekScore = totalLastWeek > 0 ? (closedLastWeek.length / totalLastWeek) * 100 : 0;

    if (clarityScore > lastWeekScore + 5) return "↗️ improving";
    if (clarityScore < lastWeekScore - 5) return "↘️ declining";
    return "→ steady";
  };

  const trend = getScoreTrend();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-4"
    >
      {/* Clarity Score */}
      <motion.div
        whileHover={{ y: -2 }}
        className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200 shadow-lg"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="font-semibold text-slate-700">Clarity Score</h3>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-slate-900">{clarityScore}%</span>
          <span className="text-sm text-slate-500">{trend}</span>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          {closedLoops.length} of {allLoops} loops closed
        </p>
      </motion.div>

      {/* Weekly Progress */}
      <motion.div
        whileHover={{ y: -2 }}
        className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200 shadow-lg"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-green-100 rounded-lg">
            <Calendar className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="font-semibold text-slate-700">This Week</h3>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-slate-900">{closedThisWeek.length}</span>
          <span className="text-sm text-slate-500">closed</span>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          {openLoops.length} still open
        </p>
      </motion.div>

      {/* Pattern Insight */}
      {pattern ? (
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-200 shadow-lg"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Lightbulb className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-semibold text-purple-900">Pattern Detected</h3>
          </div>
          <p className="text-sm text-purple-800 mb-2">{pattern.message}</p>
          <p className="text-xs text-purple-700 italic">💡 {pattern.suggestion}</p>
        </motion.div>
      ) : (
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200 shadow-lg"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-slate-100 rounded-lg">
              <Target className="w-5 h-5 text-slate-600" />
            </div>
            <h3 className="font-semibold text-slate-700">Keep Going</h3>
          </div>
          <p className="text-sm text-slate-600 mb-2">
            Close 5+ loops to unlock pattern insights
          </p>
          <p className="text-xs text-slate-500">We'll help you spot trends</p>
        </motion.div>
      )}
    </motion.div>
  );
}
