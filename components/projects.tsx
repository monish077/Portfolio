"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, Monitor, Layers, CalendarRange, CheckCircle2, Users, Flame, LayoutGrid, Clock } from "lucide-react";

interface Project {
  id: string;
  name: string;
  category: string;
  desc: string;
  tech: string[];
  features: string[];
  demoUrl: string;
  githubUrl: string;
}

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<"turf" | "kato">("turf");

  // Turf Booking Mock Interactive State
  const [selectedSport, setSelectedSport] = useState<string>("Football");
  const [bookingTime, setBookingTime] = useState<string>("06:00 PM");
  const [isBooked, setIsBooked] = useState<boolean>(false);

  // Kato Tasks Mock Interactive State
  const [tasks, setTasks] = useState([
    { id: 1, title: "Initialize API Routes", done: true, priority: "High" },
    { id: 2, title: "Set up Google OAuth", done: true, priority: "Medium" },
    { id: 3, title: "Establish Real-time Sync", done: false, priority: "High" },
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute right-0 top-1/3 w-[300px] h-[300px] bg-blue-600/5 blur-[120px] pointer-events-none" />

      {/* Title segment */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-3">ENGINEERING SHOWROOM</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          Featured <span className="gradient-text-electric">Masterpieces</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Explore production bookings and collaborative dashboards created from ground up using reactive architectures.
        </p>

        {/* Project Selector Tab Trigger */}
        <div className="inline-flex p-1.5 rounded-2xl glass-card border border-white/5 bg-white/[0.03] backdrop-blur-md mt-10">
          <button
            onClick={() => setActiveTab("turf")}
            className={`px-6 py-2.5 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
              activeTab === "turf"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            1. Turf Booking Platform
          </button>
          <button
            onClick={() => setActiveTab("kato")}
            className={`px-6 py-2.5 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
              activeTab === "kato"
                ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            2. Kato Tasks Workspace
          </button>
        </div>
      </div>

      {/* Main Feature Layout */}
      <AnimatePresence mode="wait">
        {activeTab === "turf" ? (
          <motion.div
            key="turf"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="px-3 py-1 text-[10px] font-mono font-semibold tracking-widest uppercase bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-full">
                FULL STACK WEB ARCHITECTURE
              </span>
              <h3 className="text-white text-3xl md:text-4xl font-extrabold tracking-tight">
                Turf Booking Platform
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                A robust digital portal built to simplify sports venue scheduling. Integrates security filters with real-time slot availability, enabling frictionless reservation cycles.
              </p>

              {/* Core Feature bullet grid */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  "JWT Authentication",
                  "Email Verification",
                  "REST Endpoint APIs",
                  "Booking Management",
                  "Full Stack Architecture",
                  "Database Sanity"
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs md:text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action indicators */}
              <div className="flex flex-wrap gap-4 pt-6">
                <a
                  href="https://turf-booking-seven.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs tracking-wider uppercase transition-colors"
                >
                  <span>Request Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/monish077/TURF-BOOKING"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card border border-white/5 text-gray-300 hover:text-white font-medium text-xs tracking-wider uppercase transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Sources</span>
                </a>
              </div>
            </div>

            {/* Right Mockup Code Panel */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Visual Glassmorphic glow background */}
                <div className="absolute -inset-10 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-transparent blur-3xl pointer-events-none" />

                {/* Simulated Macbook Display Mockup frame */}
                <div className="relative glass-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/5 bg-white/[0.02] backdrop-blur-md">
                  {/* Top utility browser bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-zinc-950/60">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                    </div>
                    <span className="text-[9px] font-mono text-gray-500 bg-white/5 px-4 py-0.5 rounded">
                      https://turf-booking-seven.vercel.app/
                    </span>
                    <span className="w-4" />
                  </div>

                  {/* Browser viewport simulation */}
                  <div className="p-6 md:p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white text-base font-bold flex items-center gap-2">
                          <CalendarRange className="w-5 h-5 text-blue-400" /> Ground Reservator Pro
                        </h4>
                        <p className="text-[10px] text-gray-500 font-mono">AUTHORIZED WITH BEARER JWT TOKEN</p>
                      </div>
                      <span className="px-2 py-0.5 bg-green-500/10 border border-green-500/35 text-green-400 rounded text-[9px] font-mono uppercase">
                        Active Database
                      </span>
                    </div>

                    {/* Interactive Selection simulator bar */}
                    <div className="grid grid-cols-3 gap-2">
                      {["Football", "Cricket", "Badminton"].map((sport) => (
                        <button
                          key={sport}
                          onClick={() => { setSelectedSport(sport); setIsBooked(false); }}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer text-center transition-all ${
                            selectedSport === sport
                              ? "bg-blue-600/15 border-blue-500 text-blue-300"
                              : "bg-white/[0.03] border-white/5 text-gray-400 hover:text-white"
                          }`}
                        >
                          {sport}
                        </button>
                      ))}
                    </div>

                    {/* Real-time slot manager */}
                    <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                        <span>AVAILABLE SLOT SELECTOR:</span>
                        <span className="text-purple-400">EMAIL OTP VERIFIED</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-center text-xs">
                        {["04:00 PM - 05:00 PM", "06:00 PM - 07:00 PM"].map((timeSlot) => (
                          <button
                            key={timeSlot}
                            onClick={() => { setBookingTime(timeSlot); setIsBooked(false); }}
                            className={`p-2 rounded-lg border cursor-pointer transition-all ${
                              bookingTime === timeSlot
                                ? "bg-purple-600/15 border-purple-500 text-purple-300"
                                : "bg-white/2 border-white/5 text-gray-500 hover:text-white"
                            }`}
                          >
                            {timeSlot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive validation action CTA inside mockup */}
                    <button
                      onClick={() => setIsBooked(true)}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                        isBooked
                          ? "bg-green-600 text-white cursor-default"
                          : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white"
                      }`}
                    >
                      {isBooked ? "✓ RESERVATION TRANSACTION COMPLETED SECURELY" : "PROCEED WITH RESERVATION SLOT"}
                    </button>

                    {/* Console Logger Simulation */}
                    <div className="bg-black/60 p-3 rounded-lg border border-white/5 font-mono text-[9px] text-[#22c55e] space-y-1">
                      <div>▶ POST /api/v1/auth/verify-token ... OK (200ms)</div>
                      <div>▶ DATABASE READ query ... verified available &apos;{selectedSport}&apos; at {bookingTime}</div>
                      {isBooked && (
                        <div className="text-purple-400 animate-pulse">
                          ▶ EXECUTED BOOKING FOR USER: Created ticket ID #TFT-4981
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="kato"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="px-3 py-1 text-[10px] font-mono font-semibold tracking-widest uppercase bg-purple-500/10 border border-purple-500/20 text-purple-300 rounded-full">
                COLLABORATIVE WORKSPACE SAAS
              </span>
              <h3 className="text-white text-3xl md:text-4xl font-extrabold tracking-tight">
                Kato Tasks
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                A streamlined multi-user team scheduler featuring real-time task pipelines, secure OAuth client workflows, and resilient MongoDB data storage.
              </p>

              {/* Core Feature bullet grid */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  "Task Management",
                  "Google OAuth",
                  "MongoDB DB Store",
                  "CRUD operations",
                  "Real Time Collab",
                  "Reactive UI Webs"
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs md:text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action indicators */}
              <div className="flex flex-wrap gap-4 pt-6">
                <a
                  href="https://katotasks-frontend.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs tracking-wider uppercase transition-colors"
                >
                  <span>Request Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/monish077/KatoTasks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card border border-white/5 text-gray-300 hover:text-white font-medium text-xs tracking-wider uppercase transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Sources</span>
                </a>
              </div>
            </div>

            {/* Right Mockup Code Panel (Highly responsive 3D Task Card simulation with hover tilt aesthetics) */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="absolute -inset-10 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-transparent blur-3xl pointer-events-none" />

                <div className="glass-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/5 bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:border-purple-500/30">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-zinc-950/60">
                    <div className="flex items-center gap-1.5 col-span-3">
                      <LayoutGrid className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-mono font-bold text-gray-300">KATO WORKSPACE v1.3</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[9px] text-gray-500 font-mono bg-white/5 px-2.5 py-0.5 rounded">
                      <Users className="w-3 h-3 text-emerald-400 animate-pulse" /> 3 COLLABORATORS ONLINE
                    </span>
                  </div>

                  {/* Body Simulation */}
                  <div className="p-6 md:p-8 space-y-5">
                    {/* Workspace Top Header Indicators */}
                    <div className="flex justify-between items-center bg-white/[0.03] p-3 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        <span className="text-xs text-white">OAuth Session Configured</span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-500 font-bold">CLIENT_ID: ...87a6</span>
                    </div>

                    {/* Interactive checklist task manager simulated */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-gray-500 tracking-wider">WORKSPACE backlog (CLicked Item to toggle done state):</span>

                      <div className="space-y-2">
                        {tasks.map((task) => (
                          <div
                            key={task.id}
                            onClick={() => toggleTask(task.id)}
                            className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                              task.done
                                ? "bg-zinc-900/40 border-white/5 opacity-65 line-through decoration-purple-600/50 text-gray-500"
                                : "bg-white/[0.03] border-white/10 text-white hover:border-purple-500/20"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-bold font-mono">0{task.id}.</span>
                              <span className="text-xs font-medium">{task.title}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase ${
                                task.priority === "High" ? "bg-red-500/10 text-red-400" : "bg-[#fef08a]/10 text-yellow-300"
                              }`}>
                                {task.priority}
                              </span>
                              <span className="text-[10px]">{task.done ? "✓" : "○"}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Real-time Collaboration Notification simulator toast */}
                    <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-950/20 border border-purple-500/15 text-purple-300 text-xs text-center justify-center animate-pulse">
                      <Flame className="w-4 h-4 text-orange-400" />
                      <span><strong>Monish M</strong> finalized <strong>Kato Google OAuth Integration</strong> in MongoDB!</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
