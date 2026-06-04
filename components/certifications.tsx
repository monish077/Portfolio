"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ShieldCheck, BadgeCheck, Compass, Sparkles, Star } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  category: "development" | "simulation" | "programming";
  year: string;
  glow: string;
}

const CERTS: Certificate[] = [
  { title: "Frontend Developer (React)", issuer: "Meta / Coursera Verified", category: "development", year: "2024", glow: "hover:shadow-blue-500/10 hover:border-blue-500/30" },
  { title: "React Basics", issuer: "Meta Certification Core", category: "development", year: "2024", glow: "hover:shadow-cyan-400/10 hover:border-cyan-400/30" },
  { title: "JavaScript Programming", issuer: "Certified Core Institute", category: "programming", year: "2023", glow: "hover:shadow-yellow-500/10 hover:border-yellow-500/30" },
  { title: "Python Programming", issuer: "Advanced Coding Academy", category: "programming", year: "2023", glow: "hover:shadow-blue-600/10 hover:border-blue-600/30" },
  { title: "Java Business Application", issuer: "Enterprise Engineering Course", category: "programming", year: "2024", glow: "hover:shadow-orange-500/10 hover:border-orange-500/30" },
  { title: "MongoDB Certifications", issuer: "MongoDB University Core", category: "development", year: "2024", glow: "hover:shadow-green-500/10 hover:border-green-500/30" },
  { title: "J.P. Morgan Job Simulation", issuer: "Forage - Software Engineering", category: "simulation", year: "2024", glow: "hover:shadow-purple-500/10 hover:border-purple-500/30" },
  { title: "Accenture Product Design", issuer: "Forage - Systems Design", category: "simulation", year: "2024", glow: "hover:shadow-pink-500/10 hover:border-pink-500/30" },
  { title: "AI Tools and Trends", issuer: "Emerging Tech Verified", category: "simulation", year: "2024", glow: "hover:shadow-amber-400/10 hover:border-amber-400/30" },
];

export default function CertificationsSection() {
  const [activeCategory, setActiveCategory] = useState<"all" | "development" | "simulation" | "programming">("all");

  const filteredCerts = activeCategory === "all"
    ? CERTS
    : CERTS.filter(c => c.category === activeCategory);

  return (
    <section id="certifications" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute left-0 top-1/2 w-[250px] h-[250px] bg-purple-600/5 blur-[120px] pointer-events-none" />

      {/* Section headers */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-3">CREDENTIAL REGISTER</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          Industry <span className="gradient-text-electric">Certifications</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Academic validations and technical certifications verifying system expertise, backend architecture capabilities, and frontend interface designs.
        </p>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {[
            { id: "all", label: "All Credentials" },
            { id: "development", label: "Specialist & Database" },
            { id: "programming", label: "Core Programming" },
            { id: "simulation", label: "Technical Simulations" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-4 py-2 text-xs font-mono border rounded-lg transition-all cursor-pointer ${
                activeCategory === tab.id
                  ? "bg-purple-600/10 border-purple-500 text-purple-300 shadow-md shadow-purple-500/5"
                  : "bg-white/5 border-white/5 text-gray-500 hover:text-white hover:border-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Certificate Grid with Floating micro-elements */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filteredCerts.map((cert) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              key={cert.title}
              className={`glass-card p-6 rounded-xl border border-white/5 bg-white/[0.02] backdrop-blur-md group relative overflow-hidden transition-all duration-300 ${cert.glow}`}
            >
              {/* Star decal indicator in card corner */}
              <div className="absolute top-4 right-4 text-white/5 group-hover:text-purple-400/25 transition-colors">
                <Star className="w-4 h-4" />
              </div>

              {/* Graphic Icon branding badge */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <span className="font-mono text-[9px] text-purple-400 font-bold tracking-widest uppercase">
                    {cert.category === "development" ? "DEVELOPER CREDENTIAL" :
                     cert.category === "programming" ? "PROGRAMMING MATRIX" : "SIMULATION CERTIFICATION"}
                  </span>
                  <h4 className="text-white font-bold text-sm md:text-base leading-snug group-hover:text-blue-300 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-gray-400 text-xs font-medium">
                    {cert.issuer}
                  </p>
                  
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded font-mono">
                      VALID: {cert.year}
                    </span>
                    <span className="text-[10px] font-mono text-gray-600 uppercase flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Verified <Sparkles className="w-3 h-3 text-purple-400" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Aesthetic Callout bottom decoration */}
      <div className="mt-12 text-center text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
        <Star className="w-4 h-4 text-purple-400 animate-spin" />
        <span>AUTHENTICATED SECURITY • DIGITAL PARADIGMS LINKED TO SOURCE VERIFICATION</span>
      </div>
    </section>
  );
}
