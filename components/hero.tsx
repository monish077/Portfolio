"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, Linkedin, Mail, Sparkles, ArrowUpRight, Cpu } from "lucide-react";

const ROTATING_TEXTS = [
  "Building Digital Experiences",
  "Creating Scalable Applications",
  "Turning Ideas Into Products",
  "Engineering Modern Web Solutions",
];

export default function HeroSection() {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % ROTATING_TEXTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-24 overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute inset-x-0 top-0 h-[600px] glow-aurora-blue pointer-events-none opacity-50" />
      <div className="absolute inset-x-0 bottom-0 h-[400px] glow-aurora-purple pointer-events-none opacity-40 animate-pulse-slow" />

      {/* Decorative Floating Code Pill / Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 shadow-lg shadow-blue-500/5 text-xs text-blue-400 font-mono"
      >
        <Sparkles className="w-3.5 h-3.5 animate-spin text-purple-400" />
        <span className="tracking-wide">COMPUTER SCIENCE ENGINEER • CURRENTLY BUILDING VALUE</span>
      </motion.div>

      {/* Main Core Titles */}
      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gray-400 font-medium text-lg md:text-xl tracking-wide mb-3"
        >
          Hi, I&apos;m <span className="text-white font-semibold">Monish M</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-8xl font-sans font-extrabold tracking-tighter text-white leading-none uppercase mb-6"
        >
          Full Stack <br />
          <span className="gradient-text-electric">Website Developer</span>
        </motion.h1>

        {/* Dynamic Rotating Text Wrapper */}
        <div className="h-10 md:h-14 overflow-hidden mb-8 relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={textIndex}
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -25, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-xl md:text-3xl font-mono text-purple-400 font-semibold tracking-tight"
            >
              {ROTATING_TEXTS[textIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Short bio */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gray-400 text-sm md:text-lg max-w-2xl font-sans leading-relaxed mb-10"
        >
          Computer Science Engineer specializing in modern web applications, scalable backend systems, and exceptional user experiences. Let&apos;s build something extraordinary together.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 z-20 mb-12"
        >
          <a
            href="#projects"
            className="group relative px-8 py-4.5 rounded-xl font-medium tracking-wide text-white bg-blue-600 overflow-hidden hover:bg-blue-500 transition-colors duration-200 shadow-md shadow-blue-500/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
          </a>

          <a
            href="#contact"
            className="group px-8 py-4.5 rounded-xl font-medium tracking-wide glass-card text-gray-300 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            Hire Me
          </a>
        </motion.div>

        {/* Social Connections */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex items-center gap-6"
        >
          <a
            href="https://github.com/monish077"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
            title="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/monish-m-01208426a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition-colors p-2 rounded-full hover:bg-white/5"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:monidhoni0007@gmail.com"
            className="text-gray-400 hover:text-purple-400 transition-colors p-2 rounded-full hover:bg-white/5"
            title="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>
      </div>



      {/* Floating Graphic Indicator left side */}
      <div className="absolute left-12 bottom-24 hidden xl:block z-10 glass-card p-4 rounded-xl border border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] text-gray-400 font-mono">CLIENT RATING</div>
            <div className="text-sm font-semibold text-white tracking-tight">5.0 ★ Client Focused</div>
          </div>
        </div>
      </div>
    </section>
  );
}
