"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Calendar, AlertCircle, CheckCircle2 } from "lucide-react";
import { useState } from "react";

interface CommitmentTrackerProps {
  loopTitle: string;
  onCommit: (when: "today" | "tomorrow" | "this-week") => void;
  onSkip: () => void;
}

export function CommitmentTracker({ loopTitle, onCommit, onSkip }: CommitmentTrackerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200"
    >
      <div className="flex items-start gap-3 mb-3">
        <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
        <div className="flex-1">
          <h4 className="font-semibold text-blue-900 mb-1">When will you do this?</h4>
          <p className="text-sm text-blue-700">
            Set a commitment to help you follow through
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        <button
          onClick={() => onCommit("today")}
          className="px-4 py-3 bg-white hover:bg-blue-100 border-2 border-blue-300 rounded-lg text-sm font-medium text-blue-900 transition-all hover:scale-105 active:scale-95"
        >
          Today
        </button>
        <button
          onClick={() => onCommit("tomorrow")}
          className="px-4 py-3 bg-white hover:bg-blue-100 border-2 border-blue-300 rounded-lg text-sm font-medium text-blue-900 transition-all hover:scale-105 active:scale-95"
        >
          Tomorrow
        </button>
        <button
          onClick={() => onCommit("this-week")}
          className="px-4 py-3 bg-white hover:bg-blue-100 border-2 border-blue-300 rounded-lg text-sm font-medium text-blue-900 transition-all hover:scale-105 active:scale-95"
        >
          This Week
        </button>
      </div>

      <button
        onClick={onSkip}
        className="text-xs text-blue-600 hover:text-blue-700 underline"
      >
        Skip for now
      </button>
    </motion.div>
  );
}

interface CommitmentReminderProps {
  commitments: Array<{
    loopId: string;
    loopTitle: string;
    when: string;
    missedCount: number;
  }>;
  onComplete: (loopId: string) => void;
  onPostpone: (loopId: string) => void;
  onRelease: (loopId: string) => void;
}

export function CommitmentReminder({
  commitments,
  onComplete,
  onPostpone,
  onRelease,
}: CommitmentReminderProps) {
  if (commitments.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 bg-amber-50 border border-amber-200 rounded-2xl p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <AlertCircle className="w-6 h-6 text-amber-600" />
        <h3 className="text-lg font-semibold text-amber-900">
          Commitment Check-in
        </h3>
      </div>

      <div className="space-y-3">
        {commitments.map((commitment) => (
          <div
            key={commitment.loopId}
            className="bg-white rounded-xl p-4 border border-amber-200"
          >
            <p className="text-sm text-slate-900 mb-3">
              You said you'd work on: <span className="font-semibold">"{commitment.loopTitle}"</span>
            </p>

            {commitment.missedCount > 0 && (
              <p className="text-xs text-amber-700 mb-3">
                This is the {commitment.missedCount + 1}
                {commitment.missedCount + 1 === 2 ? "nd" : commitment.missedCount + 1 === 3 ? "rd" : "th"} time
                you've postponed this...
              </p>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => onComplete(commitment.loopId)}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                Done!
              </button>
              <button
                onClick={() => onPostpone(commitment.loopId)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-sm font-medium transition-all"
              >
                Not yet
              </button>
              {commitment.missedCount >= 2 && (
                <button
                  onClick={() => onRelease(commitment.loopId)}
                  className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm font-medium transition-all"
                >
                  Maybe release?
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
