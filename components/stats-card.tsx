"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  gradient: string;
  delay?: number;
}

export function StatsCard({ icon: Icon, label, value, change, gradient, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative"
    >
      {/* Glow effect on hover */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${gradient} rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
      
      {/* Card */}
      <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 shadow-lg hover:shadow-2xl transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-2xl bg-gradient-to-br ${gradient}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          
          {change && (
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              change.startsWith('+') 
                ? 'bg-green-100 text-green-700' 
                : change.startsWith('-')
                ? 'bg-red-100 text-red-700'
                : 'bg-blue-100 text-blue-700'
            }`}>
              {change}
            </span>
          )}
        </div>
        
        <div className="space-y-1">
          <div className="text-3xl font-bold text-slate-900">
            {value}
          </div>
          <div className="text-sm text-slate-600 font-medium">
            {label}
          </div>
        </div>
        
        {/* Decorative element */}
        <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${gradient} opacity-5 rounded-3xl`} />
      </div>
    </motion.div>
  );
}
