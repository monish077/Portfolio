"use client";

import React from "react";
import { motion } from "motion/react";
import { Gauge, Smartphone, Award, Search, Key, ShieldAlert, Sparkles, TrendingUp } from "lucide-react";

interface MetricsItem {
  title: string;
  metric: string;
  desc: string;
  icon: any;
  barColor: string;
  width: string;
}

const RESULTS_DATA: MetricsItem[] = [
  { title: "Fast Performance Index", metric: "99/100", desc: "Light bundles with static page generation and server side routing strategies.", icon: Gauge, barColor: "from-green-500 to-emerald-400", width: "99%" },
  { title: "Mobile UI Responsive Fit", metric: "100%", desc: "100% seamless responsiveness across modern mobile viewport limits.", icon: Smartphone, barColor: "from-blue-500 to-indigo-400", width: "100%" },
  { title: "SEO Friendly Status", metric: "100/100", desc: "Fully structured semantic tags, schema listings, and quick index metadata configurations.", icon: Search, barColor: "from-yellow-400 to-orange-400", width: "100%" },
  { title: "Modern UI/UX Visual Score", metric: "95+", desc: "Premium dark theme matching Linear and Stripe design guidelines.", icon: Award, barColor: "from-purple-500 to-pink-500", width: "96%" },
  { title: "Scalable Architecture Core", metric: "Enterprise Ready", desc: "Modular directory paradigms built to withstand robust traffic loads.", icon: TrendingUp, barColor: "from-cyan-500 to-blue-500", width: "95%" },
  { title: "Secure Development Protocols", metric: "JWT & Salt Hash", desc: "Encryption standards avoiding database vulnerability vectors.", icon: Key, barColor: "from-red-500 to-orange-400", width: "97%" },
];

export default function ResultsSection() {
  return (
    <section id="results" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute right-0 bottom-1/3 w-[220px] h-[220px] bg-purple-600/5 blur-[100px] pointer-events-none" />

      {/* Main Header blocks */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-3 font-bold">METRICS RUNTIME</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          Trusted By <span className="gradient-text-electric">Projects Built With Passion</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Every platform built by Monish strictly aligns with Google Lighthouse guidelines, optimizing search index algorithms and user conversion.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-card border border-white/5 p-6 md:p-10 rounded-3xl relative overflow-hidden">
        
        {/* Decorative subtle background overlay blur inside card container */}
        <div className="absolute -left-10 -bottom-10 w-[200px] h-[200px] bg-blue-500/10 blur-[80px] pointer-events-none" />

        {/* Left Interactive Metric Visualiser Cards */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-white text-xl md:text-3xl font-extrabold tracking-tight mb-4 flex items-center gap-2">
            <TrendingUp className="text-blue-400" /> Solutions That Drive Results
          </h3>

          <div className="space-y-4 pt-2">
            {RESULTS_DATA.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="space-y-1 bg-white/[0.03] p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <div className="flex items-center gap-2.5 text-white font-bold tracking-tight">
                      <IconComp className="w-4 h-4 text-purple-400" />
                      <span>{item.title}</span>
                    </div>
                    <span className="font-mono text-xs text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded">
                      {item.metric}
                    </span>
                  </div>

                  <p className="text-gray-400 text-xs text-left pt-0.5">
                    {item.desc}
                  </p>

                  {/* Meter graph bar indicators */}
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: item.width }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: idx * 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${item.barColor}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Google Lighthouse Simulation Dial Showcase */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6 lg:pl-6">
          <div className="glass-card p-8 rounded-2xl border border-white/10 w-full text-center space-y-6">
            <p className="font-mono text-xs text-gray-500 font-bold tracking-wider">GOOGLE LIGHTHOUSE STATISTICS</p>
            
            {/* 3 Circular simulation Dials */}
            <div className="flex justify-center items-center gap-6">
              
              {/* Dial 1: Perf */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-20 h-20 rounded-full border-4 border-green-500/20 flex items-center justify-center text-green-400 font-mono font-bold text-lg shadow-lg shadow-green-500/5">
                  <div className="absolute inset-0 rounded-full border-4 border-green-500 border-t-transparent animate-spin-reverse" />
                  99
                </div>
                <span className="text-[10px] font-mono text-gray-400 uppercase">Performance</span>
              </div>

              {/* Dial 2: SEO */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-20 h-20 rounded-full border-4 border-green-500/20 flex items-center justify-center text-green-400 font-mono font-bold text-lg shadow-lg shadow-green-500/5">
                  <div className="absolute inset-0 rounded-full border-4 border-green-500 border-r-transparent animate-spin" />
                  100
                </div>
                <span className="text-[10px] font-mono text-gray-400 uppercase">SEO Rank</span>
              </div>

              {/* Dial 3: Structure */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-23 h-20 rounded-full border-4 border-green-500/20 flex items-center justify-center text-green-400 font-mono font-bold text-lg shadow-lg shadow-green-500/5">
                  <div className="absolute inset-x-0 rounded-full border-4 border-green-500 border-b-transparent" />
                  100
                </div>
                <span className="text-[10px] font-mono text-gray-400 uppercase">Accessibility</span>
              </div>

            </div>

            <p className="text-gray-400 text-xs leading-relaxed max-w-sm mx-auto">
              Optimized parsing architectures ensure servers strip unused variables, bundle sizes load in under 120ms, and metadata indexes map on social preview feeds.
            </p>

            <div className="pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-xs font-mono text-purple-400 font-bold uppercase animate-pulse">
              <Sparkles className="w-4 h-4" /> 100% PRODUCTION READY SCORING
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
