"use client";

import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, Award, Briefcase, Code, GraduationCap } from "lucide-react";

const PILLARS = [
  {
    title: "Full Stack Developer",
    desc: "Architecting seamless application flows from pixel-perfect UI interactions up to resilient server infrastructure.",
    icon: Code,
    color: "text-blue-400 bg-blue-500/10",
  },
  {
    title: "Problem Solver",
    desc: "Analyzing algorithmic efficiency to construct robust, high-performance engines using proper data patterns.",
    icon: CheckCircle2,
    color: "text-purple-400 bg-purple-500/10",
  },
  {
    title: "Product Builder",
    desc: "Thinking about client needs first to design clean conversion paths, fast-loading schedules, and solid flows.",
    icon: Briefcase,
    color: "text-amber-400 bg-amber-500/10",
  },
];

const STATISTICS = [
  { value: "2+", label: "Years Learning & Building", desc: "Constant growth & high excellence" },
  { value: "10+", label: "Certifications Completed", desc: "Verified system capabilities" },
  { value: "2", label: "Production Platforms", desc: "Live user-facing architectures" },
  { value: "Full Stack", label: "Developer Mindset", desc: "Trained across modern frameworks" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 relative z-10 max-w-7xl mx-auto">
      {/* Decorative side accent blur */}
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Storytelling Pitch */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-mono text-purple-400 tracking-widest uppercase">ABOUT MONISH</p>
            <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
              Building Products,<br />
              <span className="gradient-text-electric">Not Just Websites</span>
            </h2>
          </div>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed font-sans">
            As a <span className="text-white font-semibold">Computer Science Engineer</span>, I look beyond basic styling. I believe true value lies in robust software designs, optimized load times, and intuitive data structures. 
          </p>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed font-sans">
            Whether I am integrating a Spring Boot security filter, mapping relationships in MongoDB/MySQL, or crafting animated React component assemblies, my products are built for ultimate speed, security, and responsive beauty.
          </p>

          {/* Pillars List */}
          <div className="space-y-4 pt-4">
            {PILLARS.map((p, idx) => {
              const IconComp = p.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ x: 5 }}
                  className="flex gap-4 p-4 rounded-xl glass-card border border-white/5 bg-white/[0.01]"
                >
                  <div className={`p-3 rounded-lg h-fit ${p.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1">{p.title}</h4>
                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Stats Panel & Grid */}
        <div className="lg:col-span-5 space-y-6 lg:pl-6">
          <div className="glass-card p-6 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden group">
            {/* Top border dynamic highlight */}
            <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-blue-500 via-purple-500 to-transparent" />
            
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="text-blue-400 w-5 h-5" />
              <span className="font-mono text-xs text-gray-400 font-semibold tracking-wider">ACADEMIC PARADIGM & METRICS</span>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-gray-300">
                Driven by continuous learning, I specialize in combining robust backend pipelines with gorgeous responsive interfaces.
              </p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                {["React.js", "Node.js", "Spring Boot", "MongoDB", "MySQL", "REST APIs", "Cloud Deployments"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 text-xs font-mono text-gray-300 bg-white/5 border border-white/5 rounded-full hover:border-purple-500/40 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Bento Box Grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATISTICS.map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                className="glass-card p-5 rounded-xl border border-white/5 text-center flex flex-col justify-between items-center h-40"
              >
                <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans mt-2">
                  <span className={idx % 2 === 0 ? "gradient-text-electric" : "gradient-text-purple"}>
                    {stat.value}
                  </span>
                </div>
                <div className="mt-2 text-xs md:text-sm text-white font-medium tracking-tight">
                  {stat.label}
                </div>
                <div className="text-[10px] text-gray-500 uppercase font-mono mt-1">
                  {stat.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
