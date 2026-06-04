"use client";

import React from "react";
import { motion } from "motion/react";
import { Zap, MonitorCheck, FileCode, CheckSquare, Settings, Eye, HelpCircle, HeartHandshake } from "lucide-react";

interface Benefit {
  title: string;
  icon: any;
  desc: string;
  badge: string;
  color: string;
}

const BENEFITS: Benefit[] = [
  { title: "Fast Development & Delivery", icon: Zap, desc: "Rapid scaffolding using Next.js boilerplates, pre-optimized component patterns, and solid automated staging pipelines.", badge: "EFFICIENCY", color: "text-blue-400 bg-blue-500/10" },
  { title: "Modern UI/UX Designs", icon: Eye, desc: "Aesthetic layouts matching top global companies (Stripe, Linear, Apple), using premium typography, micro-motion, and dark aurora backdrops.", badge: "AESTHETICS", color: "text-purple-400 bg-purple-500/10" },
  { title: "Mobile-First Responsiveness", icon: MonitorCheck, desc: "Completely adaptive screens keeping tap targets > 44px on smaller monitors and fluid bounds on extra-wide workspaces.", badge: "COMPATIBILITY", color: "text-indigo-400 bg-indigo-500/10" },
  { title: "Clean Maintainable Code", icon: FileCode, desc: "Pure TypeScript parameters, absolute descriptive tags, structured utility functions, and zero build compilation warnings.", badge: "QUALITY", color: "text-emerald-400 bg-emerald-500/10" },
  { title: "Scalable Architecture Solutions", icon: Settings, desc: "Dividing modules, storing JWT state tokens securely, indexing database queries, and keeping REST actions highly descriptive.", badge: "ENGINEERING", color: "text-amber-400 bg-amber-500/10" },
  { title: "Algorithmic Problem Solving", icon: CheckSquare, desc: "Analyzing data constraints and algorithms, resulting in low complexity and fast-running server-side endpoints on Cloud platforms.", badge: "LOGIC", color: "text-rose-400 bg-rose-500/10" },
  { title: "Ongoing Tech Support", icon: HeartHandshake, desc: "Post-deployment validation, analytical reports, SEO monitoring, library updates, and scaling consultations whenever requested.", badge: "DEDICATION", color: "text-cyan-400 bg-cyan-500/10" },
  { title: "Affordable Enterprise Pricing", icon: HelpCircle, desc: "Premium grade development pipelines mapped to client budget tiers, ensuring maximum return on invested capital.", badge: "VALUE INDICATOR", color: "text-yellow-400 bg-yellow-500/10" },
];

export default function WhyHireMe() {
  return (
    <section id="why-hire-me" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute left-0 top-1/3 w-[260px] h-[260px] bg-indigo-600/5 blur-[100px] pointer-events-none" />

      {/* Header Info */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-3 font-bold">CLIENT ASSURANCE</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          Why Clients <span className="gradient-text-electric">Cooperate With Me</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          An overview of high structural standard standards I carry to help businesses, gym portals, clinics, and brands establish technical superiority.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {BENEFITS.map((benefit, idx) => {
          const IconComp = benefit.icon;

          return (
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              key={idx}
              className="glass-card p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md text-left hover:border-purple-500/30 hover:shadow-purple-500/5 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* Round Badge icon */}
                  <div className={`p-3 rounded-xl ${benefit.color} group-hover:scale-105 transition-transform`}>
                    <IconComp className="w-5 h-5`" />
                  </div>
                  
                  <span className="text-[9px] font-mono font-bold tracking-wider text-gray-500 py-0.5 px-2 bg-white/5 rounded">
                    {benefit.badge}
                  </span>
                </div>

                <h4 className="text-white font-bold text-base md:text-lg mb-2 tracking-tight group-hover:text-blue-300 transition-colors">
                  {benefit.title}
                </h4>
                
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4">
                  {benefit.desc}
                </p>
              </div>

              {/* Verified Badge Check indicators */}
              <div className="pt-4 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono font-bold">
                <span>✓ HIGH COMPLIANCE TARGET</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
