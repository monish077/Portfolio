"use client";

import React from "react";
import { motion } from "motion/react";
import { Search, Compass, Cpu, ShieldAlert, Rocket, CornerDownRight } from "lucide-react";

interface Step {
  num: string;
  title: string;
  icon: any;
  desc: string;
  color: string;
}

const STEPS: Step[] = [
  { num: "01", title: "Discovery", icon: Search, desc: "Mapping target client models, analyzing competitor visual boards, and detailing core software needs.", color: "border-blue-500/25 text-blue-400" },
  { num: "02", title: "Planning", icon: Compass, desc: "Architecting entity graphs, planning optimal routes, designing Figma wireframes, and framing secure OAuth needs.", color: "border-indigo-500/25 text-indigo-400" },
  { num: "03", title: "Development", icon: Cpu, desc: "Engineering pixel-perfect components, coding server APIs, and maintaining type checks.", color: "border-purple-500/25 text-purple-400" },
  { num: "04", title: "Testing", icon: ShieldAlert, desc: "Testing all requests validity, debugging API speeds, running security audits, and validating cross-platform compatibility.", color: "border-rose-500/25 text-rose-400" },
  { num: "05", title: "Deployment", icon: Rocket, desc: "Deploying build bundles securely on edge platforms, setting caching configurations, and confirming SEO status.", color: "border-green-500/25 text-green-400" },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute right-0 top-10 w-[200px] h-[200px] bg-blue-600/5 blur-[100px] pointer-events-none" />

      {/* Head section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-3">ENGINEERING WORKFLOW</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          How I Bring <span className="gradient-text-electric">Ideas To Life</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          A rigid, performance-minded tactical design cycle focused on error prevention, maximum pixel alignment, and flawless cloud distributions.
        </p>
      </div>

      {/* Grid container representing the steps sequence */}
      <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6">
        
        {/* Horizontal flow connector lines for desktop */}
        <div className="absolute top-1/4 left-1/10 right-1/10 h-[1.5px] bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 hidden md:block opacity-20 pointer-events-none z-0" />

        {STEPS.map((step, idx) => {
          const IconComp = step.icon;

          return (
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              key={step.num}
              className="glass-card p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md flex flex-col justify-between items-start text-left relative z-10 hover:border-white/15 transition-all"
            >
              {/* Vertical flow layout indicators */}
              <div className="absolute top-4 right-4 font-mono text-xs font-bold text-gray-600">
                {step.num}
              </div>

              <div>
                {/* Visual Circle Icon */}
                <div className={`p-3.5 w-fit rounded-xl bg-white/5 border mb-6 ${step.color}`}>
                  <IconComp className="w-5 h-5" />
                </div>

                <h3 className="text-white text-lg font-bold tracking-tight mb-2 flex items-center gap-2">
                  <span>{step.title}</span>
                </h3>
                
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Step indicator footer for context */}
              <div className="pt-6 mt-4 border-t border-white/5 w-full flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                <CornerDownRight className="w-3.5 h-3.5 text-blue-500" />
                <span>PHASE {step.num} READY</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
