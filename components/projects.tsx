"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ExternalLink, 
  Github, 
  Monitor, 
  Layers, 
  CalendarRange, 
  CheckCircle2, 
  Users, 
  Flame, 
  LayoutGrid, 
  Clock, 
  Mic, 
  Volume2, 
  Cpu, 
  FileText, 
  Activity, 
  Sparkles, 
  Wrench, 
  ShieldCheck, 
  Trash2, 
  UserRoundCheck
} from "lucide-react";

interface Project {
  id: "turf" | "dhoni" | "kato" | "mv" | "jayam" | "churn";
  name: string;
  category: string;
  badge: string;
  desc: string;
  tech: string[];
  features: string[];
  demoUrl: string;
  githubUrl: string;
}

const PROJECTS_LIST: Project[] = [
  {
    id: "turf",
    name: "Turf Booking Platform (Mars Arena)",
    category: "FULL STACK WEB ARCHITECTURE",
    badge: "Featured / Active",
    desc: "A robust digital portal built to simplify sports venue scheduling. Engineered with Spring Security, conflict-free automated slot reservation engines, and manager metrics dashboard.",
    tech: ["React.js", "Spring Boot", "Spring Security", "MongoDB Atlas", "JWT", "Jakarta Mail"],
    features: ["Conflict-Free Slot Allocation", "Secure JWT & OTP Validation", "Interactive Dashboard Visuals", "Automatic Email Ticket Receipts"],
    demoUrl: "https://turf-booking-seven.vercel.app/",
    githubUrl: "https://github.com/monish077/TURF-BOOKING"
  },
  {
    id: "dhoni",
    name: "DHONI AI Voice Assistant",
    category: "AI & GENATIVE AGENT ARCHITECTURE",
    badge: "GenAI & Agentic AI",
    desc: "Built a low-latency AI voice assistant platform with multi-step orchestrations. Features a Python-based agentic reasoning backend, real-time audio streams, and tool use capabilities.",
    tech: ["React.js", "TypeScript", "Node.js", "Python Agentic Core", "Gemini API", "Vercel"],
    features: ["Low-Latency Audio Streaming", "Agentic Tool Calling Matrix", "Multi-Step Reason Framework", "Dynamic Sound wave feedback"],
    demoUrl: "https://dhoni-ai.vercel.app/",
    githubUrl: "https://github.com/monish077/DHONI-AI"
  },
  {
    id: "kato",
    name: "Kato Tasks Workspace",
    category: "COLLABORATIVE SAAS WORKSPACE",
    badge: "Hackathon Winner",
    desc: "Streamlined multi-user task planner featuring instant board synchronization, Secure OAuth validation cycles, MongoDB data models, and complex column-wise filtering queries.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Firebase OAuth"],
    features: ["Google 2.0 Secure Authentication", "Complete CRUD Data Controls", "Real-Time Filter Metrics", "Highly Responsive Board Layouts"],
    demoUrl: "https://katotasks-frontend.vercel.app/",
    githubUrl: "https://github.com/monish077/KatoTasks"
  },
  {
    id: "mv",
    name: "M.V. Engineering Works",
    category: "FREELANCE INDUSTRIAL APPLICATION",
    badge: "Production Client",
    desc: "Custom high-performance business website for M.V. Engineering Works. Showcases heavy manufacturing machinery, precision metal fabrication, client portfolio, and interactive quote estimator.",
    tech: ["React.js", "Tailwind CSS", "Vite", "Motion", "Responsive Architecture"],
    features: ["Industrial Showcase Grid", "Spec-to-Weight Calculator", "Automated RFP Ingestion", "Ultra-Light Assets Loading"],
    demoUrl: "https://mv-engineering-works-114001604014.asia-southeast1.run.app/",
    githubUrl: "https://github.com/monish077/mv-engineering-website"
  },
  {
    id: "jayam",
    name: "Jayam Speciality Clinic",
    category: "FREELANCE HEALTHCARE PLATFORM",
    badge: "Production Client",
    desc: "Comprehensive outpatient healthcare solution built to display medical services, doctor availability shifts, digital walkthroughs, and an integrated diagnostic consultation scheduler.",
    tech: ["React.js", "Node.js", "Tailwind CSS", "Express.js", "MongoDB", "REST APIs"],
    features: ["Multi-Specialty Directory", "Doctor Scheduling Matrices", "Outpatient Appointment Intake", "Adaptive Visual Interfaces"],
    demoUrl: "https://jayam-speciality-clinic-114001604014.asia-southeast1.run.app",
    githubUrl: "https://github.com/monish077/Jayam-Clinic"
  },
  {
    id: "churn",
    name: "Customer Churn ML Pipeline",
    category: "DATA SCIENCE & MACHINE LEARNING",
    badge: "ML Analytics Sandbox",
    desc: "Production-ready machine learning pipeline evaluating over 440,000+ customer transaction rows. Combines tuned Random Forest models with real-time web predictive sandboxes.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Streamlit", "Random Forest"],
    features: ["91.5% Accurate Classification", "Real-Time Probability Dial", "Feature Engineering Engine", "Interactive Streamlit Sandbox"],
    demoUrl: "https://customer-churn-prediction-mrfnyfzzj55die3asdzfvs.streamlit.app/",
    githubUrl: "https://github.com/monish077/customer-churn-prediction"
  }
];

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<"turf" | "dhoni" | "kato" | "mv" | "jayam" | "churn">("turf");

  // Turf Booking Mock Interactive State
  const [selectedSport, setSelectedSport] = useState<string>("Football");
  const [bookingTime, setBookingTime] = useState<string>("06:00 PM");
  const [isBooked, setIsBooked] = useState<boolean>(false);

  // DHONI AI Voice Assistant Simulator State
  const [isAILis, setIsAILis] = useState<boolean>(false);
  const [aiTextLog, setAiTextLog] = useState<string[]>(["[System Ready]: Standing by... Click input prompt below."]);
  const [aiResponse, setAiResponse] = useState<string>("Welcome Monish! I am DHONI AI, your personal agent. Select a command to test my tools.");

  // Kato Tasks Mock Interactive State
  const [tasks, setTasks] = useState([
    { id: 1, title: "Initialize API Routes", done: true, priority: "High" },
    { id: 2, title: "Set up Google OAuth", done: true, priority: "Medium" },
    { id: 3, title: "Establish Real-time Sync", done: false, priority: "High" },
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // MV Engineering Calculator State
  const [fabType, setFabType] = useState<string>("Heavy Structural");
  const [material, setMaterial] = useState<string>("Stainless Steel");
  const [partQty, setPartQty] = useState<number>(5);
  const [calcResult, setCalcResult] = useState<{ weight: number; price: number } | null>({ weight: 245, price: 42000 });

  const calculateQuote = (type: string, mat: string, qty: number) => {
    const baseWeight = type === "Heavy Structural" ? 50 : type === "Sheet Metal" ? 12 : 28;
    const basePrice = mat === "Stainless Steel" ? 220 : mat === "Mild Steel" ? 110 : 160;
    const weight = baseWeight * qty;
    const price = weight * basePrice;
    setCalcResult({ weight, price });
  };

  // Jayam Speciality Clinic State
  const [selectedDept, setSelectedDept] = useState<string>("General Medicine");
  const [clinicDoc, setClinicDoc] = useState<string>("Dr. Jayamurugan MD (General)");
  const [clinicTime, setClinicTime] = useState<string>("10:30 AM");
  const [isClinicBooked, setIsClinicBooked] = useState<boolean>(false);

  // Churn ML state
  const [tenure, setTenure] = useState<number>(18);
  const [monthlyCharge, setMonthlyCharge] = useState<number>(75);
  const [techSupport, setTechSupport] = useState<"Yes" | "No">("No");
  const [isMlRunning, setIsMlRunning] = useState<boolean>(false);
  const [churnProb, setChurnProb] = useState<number>(42);

  const runMlPrediction = (ten: number, charge: number, support: string) => {
    setIsMlRunning(true);
    setTimeout(() => {
      // Custom algorithm mimicking churn coefficient
      const baseProb = 40;
      const tenureFactor = -0.5 * ten;
      const chargeFactor = 0.3 * charge;
      const supportFactor = support === "Yes" ? -15 : 10;
      const calculated = Math.max(2, Math.min(98, Math.round(baseProb + tenureFactor + chargeFactor + supportFactor)));
      setChurnProb(calculated);
      setIsMlRunning(false);
    }, 800);
  };

  // Select active project data
  const currentProject = PROJECTS_LIST.find((p) => p.id === activeTab)!;

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute right-0 top-1/3 w-[300px] h-[300px] bg-blue-600/5 blur-[120px] pointer-events-none" />

      {/* Title segment */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-3">ENGINEERING SHOWROOM</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          Featured <span className="gradient-text-electric">Portfolio Showcases</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Interactive sandboxes demonstrating production full stack, agentic GenAI systems, and freelance client platforms.
        </p>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-5xl mx-auto p-1.5 rounded-2xl glass-card border border-white/5 bg-white/[0.02]">
          {PROJECTS_LIST.map((proj) => (
            <button
              key={proj.id}
              onClick={() => setActiveTab(proj.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeTab === proj.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {proj.id === "turf" && "⚽ Turf Booking"}
              {proj.id === "dhoni" && "🦜 DHONI AI Agent"}
              {proj.id === "kato" && "✅ Kato Tasks"}
              {proj.id === "mv" && "⚙️ MV Engineering"}
              {proj.id === "jayam" && "🏥 Jayam Clinic"}
              {proj.id === "churn" && "📈 ML Churn Prediction"}
            </button>
          ))}
        </div>
      </div>

      {/* Main Showcase Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
        >
          {/* Left Column: Project Information */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 text-[9px] font-mono font-bold tracking-widest uppercase bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-full">
                  {currentProject.category}
                </span>
                <span className="px-2.5 py-0.5 text-[9px] font-mono bg-purple-500/15 border border-purple-500/25 text-purple-300 rounded-full">
                  {currentProject.badge}
                </span>
              </div>
              <h3 className="text-white text-2xl md:text-3.5xl font-extrabold tracking-tight">
                {currentProject.name}
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                {currentProject.desc}
              </p>

              {/* Technologies list */}
              <div className="space-y-1.5 pt-2">
                <p className="text-[11px] font-mono text-gray-500 uppercase tracking-widest">Built with technology stack:</p>
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.tech.map((t, i) => (
                    <span key={i} className="px-2.5 py-0.5 text-[10px] font-mono text-gray-300 bg-white/5 border border-white/5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dynamic Feature bullets */}
              <div className="space-y-2 pt-2">
                <p className="text-[11px] font-mono text-gray-500 uppercase tracking-widest">Key engineering outputs:</p>
                <div className="grid grid-cols-2 gap-3">
                  {currentProject.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-wrap gap-3.5 pt-4">
              <a
                href={currentProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs tracking-wider uppercase transition-colors shadow-lg shadow-blue-600/10"
              >
                <span>Request Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={currentProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-card border border-white/5 text-gray-300 hover:text-white font-medium text-xs tracking-wider uppercase transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Interactive Showcase Simulation */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="relative w-full h-full">
              {/* Mesh visual overlay */}
              <div className="absolute -inset-10 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-transparent blur-3xl pointer-events-none" />

              <div className="relative h-full flex flex-col glass-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl bg-white/[0.02] backdrop-blur-md">
                {/* Simulated Macbook / Console Top Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-zinc-950/60">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 bg-white/5 px-4 py-0.5 rounded select-all">
                    {currentProject.demoUrl}
                  </span>
                  <span className="w-4" />
                </div>

                {/* Simulation Area */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                  {/* TAB 1: TURF BOOKING PLATFORM */}
                  {activeTab === "turf" && (
                    <div className="space-y-5 text-left">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white text-base font-bold flex items-center gap-2">
                            <CalendarRange className="w-5 h-5 text-blue-400" /> Mars Arena Ground Reservator
                          </h4>
                          <p className="text-[9px] text-gray-500 font-mono">SECURE TRANS_KEY APPLIED</p>
                        </div>
                        <span className="px-2 py-0.5 bg-green-500/15 border border-green-500/30 text-green-400 rounded text-[9px] font-mono">
                          LIVE MONGO_DB Atlas
                        </span>
                      </div>

                      {/* Sports selector */}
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

                      {/* Slot selector */}
                      <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 space-y-2.5">
                        <span className="text-[9px] font-mono text-gray-500 tracking-wider block">AVAILABLE TIME SLOTS:</span>
                        <div className="grid grid-cols-2 gap-2 text-xs">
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

                      <button
                        onClick={() => setIsBooked(true)}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                          isBooked
                            ? "bg-green-600 text-white cursor-default"
                            : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white"
                        }`}
                      >
                        {isBooked ? "✓ RESERVATION COMPLETED (EMAILOTP_VERIFIED)" : "PROCEED WITH RESERVATION SLOT"}
                      </button>

                      {/* Live logs terminal */}
                      <div className="bg-black/60 p-3 rounded-lg border border-white/5 font-mono text-[9px] text-[#22c55e] space-y-1">
                        <div>▶ POST /api/v1/auth/verify-token ... STATUS OK (180ms)</div>
                        <div>▶ VERIFY SCHEDULE: query check &apos;{selectedSport}&apos; at {bookingTime}</div>
                        {isBooked && (
                          <div className="text-purple-400 animate-pulse">
                            ▶ TICKET ISSUED: Generated id #TFT-Booking92 - Mail sent via Jakarta Mail
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: DHONI AI VOICE ASSISTANT */}
                  {activeTab === "dhoni" && (
                    <div className="space-y-5 text-left">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white text-base font-bold flex items-center gap-2">
                            <Mic className="w-5 h-5 text-blue-400 animate-pulse" /> DHONI LLM-Voice Orchestrator
                          </h4>
                          <p className="text-[9px] text-gray-500 font-mono">AGENT RUNTIME ACTIVE</p>
                        </div>
                        <span className="px-2 py-0.5 bg-blue-500/15 border border-blue-500/30 text-blue-400 rounded text-[9px] font-mono">
                          Gemini 3.5 Flash
                        </span>
                      </div>

                      {/* Bouncing audio wave simulation */}
                      <div className="h-16 flex items-center justify-center gap-1.5 bg-zinc-950/40 border border-white/5 rounded-xl relative overflow-hidden">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => {
                          const activeHeight = 15 + ((i * 13) % 40);
                          const idleHeight = 12 + ((i * 7) % 6);
                          return (
                            <motion.div
                              key={i}
                              animate={isAILis ? {
                                height: [12, activeHeight, 12]
                              } : {
                                height: [12, idleHeight, 12]
                              }}
                              transition={{
                                repeat: Infinity,
                                duration: isAILis ? 0.35 + (i % 3) * 0.1 : 0.8 + (i % 2) * 0.2,
                                ease: "easeInOut"
                              }}
                              className={`w-1 rounded-full ${isAILis ? "bg-gradient-to-t from-blue-500 to-purple-500" : "bg-zinc-700"}`}
                            />
                          );
                        })}
                        <span className="absolute bottom-1 right-2 text-[8px] font-mono text-gray-600">INPUT AUDIO POWER FEED</span>
                      </div>

                      {/* Interactive Presets */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-mono text-gray-500 tracking-wider block">TEST AGENT ACTIONS (CLICK PROMPT):</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                          {[
                            { label: "Book a Turf for tonight", response: "Invoking Turf Booking Tool. Fetching available slots for Football tonight at 06:00 PM. Verification sent." },
                            { label: "Predict Customer Churn", response: "Launching classification pipeline on client churn dataset. Processing customer tensor arrays. Result: High risk identified." },
                            { label: "Get latest clinic doctors", response: "Scanning Jayam Clinic doctor listings. Dr. Jayamurugan is available in General Medicine today from 10:00 AM." }
                          ].map((cmd, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setIsAILis(true);
                                setAiTextLog(p => [...p, `[User Command]: "${cmd.label}"`, `[Agent Action]: Tool calling initiated...`]);
                                setTimeout(() => {
                                  setAiResponse(cmd.response);
                                  setAiTextLog(p => [...p, `[Agent Output]: ${cmd.response.substring(0, 30)}... Done`]);
                                  setIsAILis(false);
                                }, 1200);
                              }}
                              className="p-2.5 rounded-lg border border-white/5 bg-white/[0.02] text-left text-[11px] text-gray-300 hover:border-blue-500/30 transition-all cursor-pointer truncate"
                            >
                              🎤 &quot;{cmd.label}&quot;
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Voice response display */}
                      <div className="p-3.5 bg-blue-500/5 rounded-xl border border-blue-500/15 flex gap-2.5 items-start">
                        <Volume2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[10px] font-mono text-blue-400 uppercase tracking-widest font-bold">AI Agent Speaks:</p>
                          <p className="text-xs text-gray-200 mt-1">{aiResponse}</p>
                        </div>
                      </div>

                      {/* Console debugger log block */}
                      <div className="bg-black/60 p-2.5 rounded-lg border border-white/5 font-mono text-[9px] text-[#22c55e] max-h-24 overflow-y-auto space-y-0.5">
                        {aiTextLog.map((log, i) => (
                          <div key={i}>{log}</div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: KATO TASKS WORKSPACE */}
                  {activeTab === "kato" && (
                    <div className="space-y-5 text-left">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white text-base font-bold flex items-center gap-2">
                            <LayoutGrid className="w-5 h-5 text-purple-400" /> Kato Task Pipeline v1.3
                          </h4>
                          <p className="text-[9px] text-gray-500 font-mono">3 TEAM MEMBERS ACTIVE IN SECURE WEBSOCKET</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[9px] text-emerald-400 font-mono bg-emerald-500/15 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                          <Users className="w-3 h-3 text-emerald-400" /> Google Auth Active
                        </span>
                      </div>

                      {/* Interactive board rows */}
                      <div className="space-y-2">
                        <span className="text-[9px] font-mono text-gray-500 tracking-wider block">TASK BOARD (CLICK ITEM TO COMPLETE):</span>
                        <div className="space-y-2">
                          {tasks.map((t) => (
                            <div
                              key={t.id}
                              onClick={() => toggleTask(t.id)}
                              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                                t.done
                                  ? "bg-zinc-900/40 border-white/5 opacity-65 line-through text-gray-500"
                                  : "bg-white/[0.03] border-white/10 text-white hover:border-purple-500/30"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-mono font-bold text-purple-400">0{t.id}.</span>
                                <span className="text-xs font-medium">{t.title}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase ${
                                  t.priority === "High" ? "bg-red-500/10 text-red-400" : "bg-yellow-500/10 text-yellow-300"
                                }`}>
                                  {t.priority}
                                </span>
                                <span className="text-[10px]">{t.done ? "✓ Done" : "○ Pending"}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Notification ticker */}
                      <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/15 text-purple-300 text-xs text-center flex items-center justify-center gap-2">
                        <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                        <span><strong>Monish M</strong> pushed real-time sync with MongoDB database!</span>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: M.V. ENGINEERING WORKS */}
                  {activeTab === "mv" && (
                    <div className="space-y-5 text-left">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white text-base font-bold flex items-center gap-2">
                            <Wrench className="w-5 h-5 text-yellow-500" /> MV Engineering Quote Estimator
                          </h4>
                          <p className="text-[9px] text-gray-500 font-mono">SPECIFICATION-TO-COST CALCULATOR</p>
                        </div>
                        <span className="px-2 py-0.5 bg-yellow-500/15 border border-yellow-500/30 text-yellow-400 rounded text-[9px] font-mono">
                          M.V. Works Engine
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        {/* Selector 1 */}
                        <div className="space-y-1.5">
                          <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">FABRICATION TYPE:</label>
                          <select
                            value={fabType}
                            onChange={(e) => {
                              setFabType(e.target.value);
                              calculateQuote(e.target.value, material, partQty);
                            }}
                            className="w-full bg-zinc-950 border border-white/10 rounded-lg p-2 text-xs text-white outline-none cursor-pointer"
                          >
                            <option value="Heavy Structural">Heavy Structural Steel</option>
                            <option value="Sheet Metal">Sheet Metal Fabrication</option>
                            <option value="Precision Machinery">Precision Machined Component</option>
                          </select>
                        </div>

                        {/* Selector 2 */}
                        <div className="space-y-1.5">
                          <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">MATERIAL CLASSIFICATION:</label>
                          <select
                            value={material}
                            onChange={(e) => {
                              setMaterial(e.target.value);
                              calculateQuote(fabType, e.target.value, partQty);
                            }}
                            className="w-full bg-zinc-950 border border-white/10 rounded-lg p-2 text-xs text-white outline-none cursor-pointer"
                          >
                            <option value="Stainless Steel">Stainless Steel (304/316)</option>
                            <option value="Mild Steel">Mild Steel (MS Plate)</option>
                            <option value="Aluminium">High-Grade Aluminium</option>
                          </select>
                        </div>
                      </div>

                      {/* Quantity input slider */}
                      <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-mono text-gray-400">
                          <span>BATCH ORDER QUANTITY:</span>
                          <span className="text-yellow-400 font-bold">{partQty} Units</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="25"
                          value={partQty}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setPartQty(val);
                            calculateQuote(fabType, material, val);
                          }}
                          className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                        />
                      </div>

                      {/* Calculation results */}
                      {calcResult && (
                        <div className="grid grid-cols-2 gap-3 p-3.5 bg-yellow-500/5 rounded-xl border border-yellow-500/20 text-center">
                          <div>
                            <span className="text-[9px] font-mono text-gray-500 block uppercase">ESTIMATED MASS</span>
                            <span className="text-base font-extrabold text-white">{calcResult.weight} KGs</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono text-gray-500 block uppercase">PROJECTED VALUE</span>
                            <span className="text-base font-extrabold text-yellow-400">₹{calcResult.price.toLocaleString("en-IN")}</span>
                          </div>
                        </div>
                      )}

                      <button
                        onClick={() => {
                          calculateQuote(fabType, material, partQty);
                          alert(`RFQ Sheet submitted! Generated engineering request for ${partQty} units of ${material} ${fabType}.`);
                        }}
                        className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-yellow-400 border border-yellow-500/20 rounded-xl text-xs font-mono uppercase tracking-wider transition-colors"
                      >
                        Generate Engineering Proposal RFQ
                      </button>
                    </div>
                  )}

                  {/* TAB 5: JAYAM SPECIALITY CLINIC */}
                  {activeTab === "jayam" && (
                    <div className="space-y-5 text-left">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white text-base font-bold flex items-center gap-2">
                            <Activity className="w-5 h-5 text-pink-500" /> Jayam Speciality Clinic Portal
                          </h4>
                          <p className="text-[9px] text-gray-500 font-mono">SECURE OUTPATIENT REGISTRY</p>
                        </div>
                        <span className="px-2 py-0.5 bg-pink-500/15 border border-pink-500/30 text-pink-400 rounded text-[9px] font-mono">
                          MongoDB Core REST
                        </span>
                      </div>

                      {/* Departments */}
                      <div className="grid grid-cols-3 gap-2">
                        {["General Medicine", "Cardiology", "Pediatrics"].map((dept) => (
                          <button
                            key={dept}
                            onClick={() => {
                              setSelectedDept(dept);
                              const doc = dept === "General Medicine" ? "Dr. Jayamurugan MD (General)" : dept === "Cardiology" ? "Dr. Ramasamy DM (Cardio)" : "Dr. Priya DCH (Pedia)";
                              setClinicDoc(doc);
                              setIsClinicBooked(false);
                            }}
                            className={`p-2 rounded-lg text-[11px] font-semibold border cursor-pointer text-center transition-all ${
                              selectedDept === dept
                                ? "bg-pink-600/15 border-pink-500 text-pink-300"
                                : "bg-white/[0.03] border-white/5 text-gray-400 hover:text-white"
                            }`}
                          >
                            {dept}
                          </button>
                        ))}
                      </div>

                      {/* Doctor availability walkthrough info */}
                      <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 space-y-3">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span className="text-gray-400">PRIMARY SPECIALIST:</span>
                          <span className="text-pink-400 font-bold">{clinicDoc}</span>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">AVAILABLE TIMESLOTS TODAY:</span>
                          <div className="grid grid-cols-3 gap-2 text-center text-xs">
                            {["09:30 AM", "10:30 AM", "04:30 PM"].map((slot) => (
                              <button
                                key={slot}
                                onClick={() => { setClinicTime(slot); setIsClinicBooked(false); }}
                                className={`p-1.5 rounded border text-[11px] cursor-pointer transition-all ${
                                  clinicTime === slot
                                    ? "bg-purple-600/15 border-purple-500 text-purple-300"
                                    : "bg-white/2 border-white/5 text-gray-500 hover:text-white"
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Appointment confirmation CTA */}
                      <button
                        onClick={() => setIsClinicBooked(true)}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                          isClinicBooked
                            ? "bg-green-600 text-white cursor-default"
                            : "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white"
                        }`}
                      >
                        {isClinicBooked ? "✓ APPOINTMENT CONFIRMED AT CLINIC" : `CONFIRM SECURE CONSULTATION WITH ${clinicDoc.split(" ")[1]}`}
                      </button>

                      {/* Secure appointment telemetry */}
                      <div className="bg-black/60 p-3 rounded-lg border border-white/5 font-mono text-[9px] text-[#22c55e] space-y-0.5">
                        <div>▶ POST /api/v1/appointments/book ... SUCCESS (200 OK)</div>
                        {isClinicBooked && (
                          <div className="text-pink-400 animate-pulse">
                            ▶ REGISTERED: ID #JMC-OP-${clinicTime.replace(/[\s:]/g, "")} - Doctor shift reserved successfully.
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 6: CUSTOMER CHURN PIPELINE */}
                  {activeTab === "churn" && (
                    <div className="space-y-5 text-left">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white text-base font-bold flex items-center gap-2">
                            <Cpu className="w-5 h-5 text-emerald-400" /> Customer Churn Prediction ML Sandbox
                          </h4>
                          <p className="text-[9px] text-gray-500 font-mono">SCIKIT-LEARN RANDOM FOREST MATRIX</p>
                        </div>
                        <span className="px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded text-[9px] font-mono">
                          91.5% Accuracy
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        {/* Slide 1 */}
                        <div className="space-y-1 bg-white/[0.02] p-2.5 rounded-lg border border-white/5">
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>TENURE:</span>
                            <span className="text-emerald-400 font-bold">{tenure} Months</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="72"
                            value={tenure}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setTenure(val);
                              runMlPrediction(val, monthlyCharge, techSupport);
                            }}
                            className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>

                        {/* Slide 2 */}
                        <div className="space-y-1 bg-white/[0.02] p-2.5 rounded-lg border border-white/5">
                          <div className="flex justify-between text-[10px] font-mono text-gray-400">
                            <span>MONTHLY CHARGE:</span>
                            <span className="text-emerald-400 font-bold">${monthlyCharge}</span>
                          </div>
                          <input
                            type="range"
                            min="15"
                            max="120"
                            value={monthlyCharge}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setMonthlyCharge(val);
                              runMlPrediction(tenure, val, techSupport);
                            }}
                            className="w-full h-1 bg-zinc-800 rounded appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>
                      </div>

                      {/* Tech support select */}
                      <div className="flex items-center justify-between p-3 bg-white/[0.03] rounded-xl border border-white/5">
                        <span className="text-[10px] font-mono text-gray-400 uppercase">INCLUDED TECH SUPPORT SYSTEM:</span>
                        <div className="flex gap-2">
                          {["Yes", "No"].map((v) => (
                            <button
                              key={v}
                              onClick={() => {
                                setTechSupport(v as any);
                                runMlPrediction(tenure, monthlyCharge, v);
                              }}
                              className={`px-3 py-1 text-xs font-mono rounded border cursor-pointer ${
                                techSupport === v
                                  ? "bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold"
                                  : "bg-white/5 border-white/5 text-gray-500"
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Probabilities Output Dial Meter */}
                      <div className="p-3.5 bg-zinc-950/40 rounded-xl border border-white/5 flex items-center justify-between">
                        <div>
                          <span className="text-[9px] font-mono text-gray-500 block uppercase">RANDOM FOREST EVALUATION:</span>
                          <h5 className="text-white text-sm font-bold mt-1">
                            {isMlRunning ? "Evaluating Hyperparameters..." : churnProb > 50 ? "⚠️ High Risk of Churn" : "✓ Resilient Customer Node"}
                          </h5>
                          <p className="text-[10px] text-gray-400 mt-0.5">
                            {churnProb > 50 ? "Action: Prompt retention discounts immediately." : "Action: Standard engagement matrix sufficient."}
                          </p>
                        </div>

                        <div className="relative flex flex-col items-center">
                          <div className="w-14 h-14 rounded-full border-2 border-white/5 flex items-center justify-center text-xs font-mono font-extrabold text-emerald-400">
                            {isMlRunning ? "..." : `${churnProb}%`}
                          </div>
                          <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase">CHURN RISK</span>
                        </div>
                      </div>

                      {/* Model diagnostics logs */}
                      <div className="bg-black/60 p-2.5 rounded-lg border border-white/5 font-mono text-[9px] text-[#22c55e] space-y-0.5">
                        <div>▶ MODEL: Random Forest Classifier (MaxDepth=12, Estimators=150)</div>
                        <div>▶ DIAGNOSTICS: Out-of-bag accuracy verified at 91.54%</div>
                        {isMlRunning && <div className="text-yellow-400">▶ Recalculating customer metrics vector array...</div>}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
