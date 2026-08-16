"use client";

import { useSession, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cloud, Sparkles, Wind, ArrowRight, Check } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { data: session } = useSession();
  const router = useRouter();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const handleGetStarted = () => {
    // For now, go directly to dashboard (demo mode)
    router.push("/dashboard");
  };

  const floatingThoughts = [
    { text: "assignment...", x: "10%", y: "20%", delay: 0 },
    { text: "that message...", x: "85%", y: "15%", delay: 0.2 },
    { text: "yesterday...", x: "15%", y: "35%", delay: 0.4 },
    { text: "what they think of me...", x: "80%", y: "30%", delay: 0.1 },
    { text: "money...", x: "25%", y: "60%", delay: 0.3 },
    { text: "call back...", x: "70%", y: "55%", delay: 0.5 },
    { text: "gym...", x: "12%", y: "75%", delay: 0.2 },
    { text: "rude to her...", x: "88%", y: "70%", delay: 0.4 },
    { text: "deadline...", x: "30%", y: "85%", delay: 0.1 },
    { text: "the thing I forgot...", x: "65%", y: "82%", delay: 0.3 },
  ];

  const benefits = [
    "Stop feeling overwhelmed",
    "Actually close mental loops",
    "See your progress visually",
    "No generic advice",
    "Just clarity",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0 0 0 / 0.15) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-200/10 rounded-full blur-3xl animate-pulse delay-500" />

      {/* Minimal Navigation */}
      <nav className="relative z-10 px-8 py-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xs font-semibold text-slate-600 tracking-[0.3em] uppercase"
        >
          Open Loops
        </motion.div>
        {session && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 font-medium">
                Dashboard →
              </Button>
            </Link>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <motion.section 
        style={{ opacity, scale }}
        className="relative z-10 min-h-[calc(100vh-200px)] flex flex-col items-center justify-center px-6 md:px-12"
      >
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Main Heading */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif text-slate-900 leading-[1.1] tracking-tight">
              How many tabs<br />
              are still open<br />
              <span className="inline-block">
                in your{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">head?</span>
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="absolute bottom-2 left-0 h-3 bg-yellow-200/40 -z-0"
                  />
                </span>
              </span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-light"
            >
              You don't have to organize them.<br />
              <span className="text-slate-500">Just put them down.</span>
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={handleGetStarted}
              className="group relative inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-medium px-10 py-5 rounded-full text-lg shadow-2xl shadow-slate-900/20 hover:shadow-slate-900/30 transition-all duration-300 hover:scale-105 active:scale-100"
            >
              <span className="relative z-10">DUMP YOUR THOUGHTS</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="text-2xl"
              >
                →
              </motion.span>
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 rounded-full overflow-hidden">
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                  className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                /></div>
            </button>

            <button
              onClick={() => {
                // Set demo mode flag and add demo data
                const demoLoops = [
                  { id: "demo-1", title: "Reply to mom's message from last Tuesday", description: null, isResolved: false, category: "act", createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), resolvedAt: null },
                  { id: "demo-2", title: "Decide whether to accept that job offer", description: null, isResolved: false, category: "shrink", createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), resolvedAt: null },
                  { id: "demo-3", title: "Book dentist appointment I've been avoiding", description: null, isResolved: false, category: "act", createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), resolvedAt: null },
                  { id: "demo-4", title: "That argument with Jake - still bothers me", description: null, isResolved: false, category: "release", createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), resolvedAt: null },
                  { id: "demo-5", title: "Update my resume for new opportunities", description: null, isResolved: false, category: "wait", createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), resolvedAt: null },
                ];
                // Use separate storage key for demo
                localStorage.setItem("demoMode", "true");
                localStorage.setItem("demoMentalLoadItems", JSON.stringify(demoLoops));
                router.push("/dashboard?demo=true");
              }}
              className="group relative inline-flex items-center gap-3 bg-white/80 hover:bg-white text-slate-900 font-medium px-8 py-4 rounded-full text-base border-2 border-slate-200 hover:border-slate-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-100"
            >
              <Sparkles className="w-5 h-5" />
              <span>Try Demo</span>
            </button>
          </motion.div>

          {/* Quick benefits below CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500"
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + (i * 0.1) }}
                className="flex items-center gap-2"
              >
                <Check className="w-4 h-4 text-green-600" />
                <span>{benefit}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Floating thought snippets */}
        <div className="absolute inset-0 pointer-events-none">
          {floatingThoughts.map((thought, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: [0.3, 0.6, 0.3],
                  y: [0, -10, 0],
                  scale: 1
                }}
                transition={{ 
                  opacity: { repeat: Infinity, duration: 3, delay: thought.delay },
                  y: { repeat: Infinity, duration: 4, delay: thought.delay, ease: "easeInOut" },
                  scale: { duration: 0.5, delay: thought.delay }
                }}
                style={{ 
                  position: 'absolute',
                  left: thought.x,
                  top: thought.y
                }}
                className="text-sm text-slate-400 italic whitespace-nowrap"
              >
                {thought.text}
              </motion.div>
            ))}
          </div>
      </motion.section>

      {/* Bottom Feature Cards */}
      <div className="relative z-10 pb-12 px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { 
              icon: Cloud, 
              title: "Unload everything", 
              desc: "Dump your thoughts exactly as they are.", 
              color: "from-blue-500/10 to-cyan-500/10", 
              iconColor: "text-blue-600",
              tip: "No organizing needed"
            },
            { 
              icon: Sparkles, 
              title: "Get clarity", 
              desc: "AI helps you understand why they're still open.", 
              color: "from-purple-500/10 to-pink-500/10", 
              iconColor: "text-purple-600",
              tip: "Automatic categorization"
            },
            { 
              icon: Wind, 
              title: "Feel lighter", 
              desc: "Make a decision. Close the tab.", 
              color: "from-green-500/10 to-emerald-500/10", 
              iconColor: "text-green-600",
              tip: "Track your progress"
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + (i * 0.1), duration: 0.6 }}
              onMouseEnter={() => setHoveredFeature(i)}
              onMouseLeave={() => setHoveredFeature(null)}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              <div 
                className={`absolute inset-0 bg-gradient-to-br rounded-2xl blur-xl transition-opacity duration-300 ${
                  hoveredFeature === i ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ background: `linear-gradient(to bottom right, ${feature.color})` }} 
              />
              <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl p-8 text-center border border-slate-200/50 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:shadow-slate-900/10 transition-all duration-300">
                <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">{feature.desc}</p>
                
                {/* Tooltip on hover */}
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ 
                    opacity: hoveredFeature === i ? 1 : 0,
                    y: hoveredFeature === i ? 0 : 5
                  }}
                  className="text-xs text-slate-500 italic"
                >
                  → {feature.tip}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Social Proof */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="relative z-10 text-center py-12 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-slate-500 mb-4">Trusted by people who want mental clarity</p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white"
                />
              ))}
            </div>
            <p className="text-sm text-slate-600 ml-2">
              Join others clearing their minds
            </p>
          </div>
        </div>
      </motion.div>

      {/* Subtle Footer */}
      <div className="relative z-10 text-center pb-6 text-xs text-slate-400">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Made with calm in mind
        </motion.p>
      </div>
    </div>
  );
}
