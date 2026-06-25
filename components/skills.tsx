"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, Database, Code, ShieldCheck, Terminal, Compass, Cpu } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // Percentage
  category: "frontend" | "backend" | "database" | "ai_ml" | "tools";
  color: string; // Tailwind glow border color style
  iconName: string;
}

const SKILLS_DATA: SkillItem[] = [
  // Frontend
  { name: "React.js", level: 92, category: "frontend", color: "hover:border-blue-500/50 hover:shadow-blue-500/10", iconName: "⚛️" },
  { name: "JavaScript", level: 90, category: "frontend", color: "hover:border-yellow-500/50 hover:shadow-yellow-500/10", iconName: "🟨" },
  { name: "HTML5", level: 95, category: "frontend", color: "hover:border-orange-500/50 hover:shadow-orange-500/10", iconName: "🟧" },
  { name: "CSS3", level: 88, category: "frontend", color: "hover:border-blue-400/50 hover:shadow-blue-400/10", iconName: "🟦" },

  // Backend
  { name: "Node.js", level: 88, category: "backend", color: "hover:border-green-500/50 hover:shadow-green-500/10", iconName: "🟩" },
  { name: "Express.js", level: 86, category: "backend", color: "hover:border-zinc-400/50 hover:shadow-zinc-400/10", iconName: "🚂" },
  { name: "Spring Boot", level: 82, category: "backend", color: "hover:border-green-600/50 hover:shadow-green-600/10", iconName: "🍃" },
  { name: "Java", level: 85, category: "backend", color: "hover:border-red-500/50 hover:shadow-red-500/10", iconName: "☕" },
  { name: "REST APIs", level: 90, category: "backend", color: "hover:border-teal-500/50 hover:shadow-teal-500/10", iconName: "🔌" },

  // Database
  { name: "MongoDB", level: 86, category: "database", color: "hover:border-green-400/50 hover:shadow-green-400/10", iconName: "🍃" },
  { name: "MySQL", level: 88, category: "database", color: "hover:border-blue-600/50 hover:shadow-blue-600/10", iconName: "🐬" },
  { name: "Vector Databases", level: 80, category: "database", color: "hover:border-purple-500/50 hover:shadow-purple-500/10", iconName: "📐" },

  // AI & ML
  { name: "Python", level: 92, category: "ai_ml", color: "hover:border-yellow-400/50 hover:shadow-yellow-400/10", iconName: "🐍" },
  { name: "Machine Learning", level: 85, category: "ai_ml", color: "hover:border-emerald-500/50 hover:shadow-emerald-500/10", iconName: "🧠" },
  { name: "Pandas & NumPy", level: 88, category: "ai_ml", color: "hover:border-blue-300/50 hover:shadow-blue-300/10", iconName: "📊" },
  { name: "Scikit-Learn", level: 84, category: "ai_ml", color: "hover:border-orange-400/50 hover:shadow-orange-400/10", iconName: "🤖" },
  { name: "LangChain & RAG", level: 82, category: "ai_ml", color: "hover:border-pink-500/50 hover:shadow-pink-500/10", iconName: "🦜" },
  { name: "Prompt Engineering", level: 90, category: "ai_ml", color: "hover:border-indigo-400/50 hover:shadow-indigo-400/10", iconName: "📝" },
  { name: "C Language", level: 80, category: "ai_ml", color: "hover:border-blue-700/50 hover:shadow-blue-700/10", iconName: "⚙️" },

  // Tools
  { name: "Git & GitHub", level: 90, category: "tools", color: "hover:border-orange-600/50 hover:shadow-orange-600/10", iconName: "🔀" },
  { name: "Postman", level: 88, category: "tools", color: "hover:border-orange-400/50 hover:shadow-orange-400/10", iconName: "🚀" },
  { name: "VS Code", level: 94, category: "tools", color: "hover:border-blue-500/50 hover:shadow-blue-500/10", iconName: "💻" },
  { name: "Jupyter Notebook", level: 85, category: "tools", color: "hover:border-orange-500/50 hover:shadow-orange-500/10", iconName: "📓" },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<"all" | "frontend" | "backend" | "database" | "ai_ml" | "tools">("all");

  const filteredSkills = activeCategory === "all"
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === activeCategory);

  const categories = [
    { id: "all", label: "All Skills", count: SKILLS_DATA.length, icon: Compass },
    { id: "frontend", label: "Front End", count: SKILLS_DATA.filter((s) => s.category === "frontend").length, icon: Code },
    { id: "backend", label: "Back End", count: SKILLS_DATA.filter((s) => s.category === "backend").length, icon: Terminal },
    { id: "database", label: "Database", count: SKILLS_DATA.filter((s) => s.category === "database").length, icon: Database },
    { id: "ai_ml", label: "AI & ML / Python", count: SKILLS_DATA.filter((s) => s.category === "ai_ml").length, icon: Cpu },
    { id: "tools", label: "Tools", count: SKILLS_DATA.filter((s) => s.category === "tools").length, icon: Layers },
  ] as const;

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-3">ENGINEERING ARSENAL</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          Tech Stack &amp; <span className="gradient-text-electric">Proficiencies</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Interactive matrix graphing current command and capability levels for both development workflows and deployment automation tools.
        </p>
      </div>

      {/* Tabs Filter Controller */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => {
          const IconComp = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-mono transition-all duration-300 border cursor-pointer ${
                isActive
                  ? "bg-blue-600/10 border-blue-500/40 text-blue-400 shadow-md shadow-blue-500/5"
                  : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/10"
              }`}
            >
              <IconComp className="w-4 h-4" />
              <span>{cat.label}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] ${isActive ? "bg-blue-500/20 text-blue-300" : "bg-white/5 text-gray-500"}`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid Frame */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              key={skill.name}
              className={`glass-card p-5 rounded-xl border border-white/5 bg-zinc-950/20 shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden ${skill.color}`}
            >
              {/* Subtle background mesh on active card hover */}
              <div className="absolute inset-0 bg-transparent group-hover:bg-gradient-to-tr group-hover:from-white/5 pointer-events-none transition-all" />

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl group-hover:scale-110 transition-transform">{skill.iconName}</span>
                  <h4 className="text-white font-semibold text-sm tracking-tight">{skill.name}</h4>
                </div>
                <span className="font-mono text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded uppercase">
                  {skill.category}
                </span>
              </div>

              {/* Progress Level Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[11px] text-gray-400">
                  <span>Capability</span>
                  <span className="text-white font-bold">{skill.level}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Verified Badges Decorative banner */}
      <div className="mt-12 p-5 rounded-2xl glass-card border border-white/5 bg-gradient-to-r from-blue-950/10 via-purple-950/10 to-transparent flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
            <ShieldCheck className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h5 className="text-white font-semibold text-sm">Industrial Standards Aligned</h5>
            <p className="text-gray-400 text-xs">Ensuring proper REST documentation, safe JWT hashing structure, and modern CI/CD automations.</p>
          </div>
        </div>
        <div className="flex gap-4 text-[10px] md:text-xs font-mono text-gray-400 shrink-0">
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /> SECURE AUTH</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> REST API</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-purple-500" /> CLOUD DEPLOY</span>
        </div>
      </div>
    </section>
  );
}
