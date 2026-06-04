"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Activity, Landmark, ShieldCheck, Pocket, Server, ChevronRight, Sparkles, MessageCircleCode, Check } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  badge: "Starter" | "Professional" | "Enterprise";
  price: string;
  desc: string;
  bullets: string[];
  features: string[];
  icon: any;
  glowColor: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "corp",
    title: "Business Websites",
    badge: "Starter",
    price: "From $799",
    desc: "Establish an elegant, highly reputable web authority for your scaling team or company.",
    bullets: ["Company Profiles", "Corporate Websites", "Professional Digital Presence"],
    features: ["Responsive layout", "SEO optimization included", "Speed Index < 1.1s", "Contact logs integration"],
    icon: Landmark,
    glowColor: "group-hover:border-blue-500/40 group-hover:shadow-blue-500/10",
  },
  {
    id: "gym",
    title: "Gym & Fitness Websites",
    badge: "Professional",
    price: "From $1,299",
    desc: "Acquire local fitness leads and manage trainer availability structures directly.",
    bullets: ["Membership Plans Showcase", "Trainer Authority Profiles", "Class Schedules Matrix", "Interactive Lead Generation Form"],
    features: ["Interactive pricing cards", "Responsive mobile calendars", "Lead tracking metrics", "Google Map & Social hooks"],
    icon: Activity,
    glowColor: "group-hover:border-purple-500/40 group-hover:shadow-purple-500/10",
  },
  {
    id: "clinic",
    title: "Clinic & Healthcare Websites",
    badge: "Enterprise",
    price: "From $1,999",
    desc: "Safe and secure systems for localized patient intake, reviews, and appointment slots.",
    bullets: ["Patient Appointment Booking", "Doctor Bio Profiles", "Service Segment Overviews", "Secure Inquiry Forms"],
    features: ["HIPAA-designed data safety", "Custom email alerts", "Downloadable intake pdfs", "Direct CRM Sync options"],
    icon: ShieldCheck,
    glowColor: "group-hover:border-green-500/40 group-hover:shadow-green-500/10",
  },
  {
    id: "port",
    title: "Portfolio Websites",
    badge: "Starter",
    price: "From $699",
    desc: "Bespoke personal brand showrooms built to impress premium recruiters and angel investors.",
    bullets: ["Personal Branding Elements", "Creative Rich-Media Showcases", "Professional Resumes & Link-Hubs"],
    features: ["Awwwards style micro-motion", "Fast static file load", "Lighthouse 98+ target", "Social stream integrations"],
    icon: Pocket,
    glowColor: "group-hover:border-indigo-500/40 group-hover:shadow-indigo-500/10",
  },
  {
    id: "land",
    title: "Landing Pages",
    badge: "Professional",
    price: "From $599",
    desc: "High Conversion funnels focused on maximum content absorption and rapid action capture.",
    bullets: ["Product Launch Pages", "Strategic Marketing Funnels", "High-Converting Lead Captures"],
    features: ["Optimized Hero copy grids", "Fast signups validation", "A/B setup readiness", "Complete analytics tags"],
    icon: Briefcase,
    glowColor: "group-hover:border-rose-500/40 group-hover:shadow-rose-500/10",
  },
  {
    id: "app",
    title: "Custom Web Applications",
    badge: "Enterprise",
    price: "From $2,899",
    desc: "Fully bespoke SaaS models connecting secure servers with data stores and custom administration dashboards.",
    bullets: ["SaaS & Admin Dashboards", "Advanced Booking Platforms", "CRM Tools & Pipelines", "Custom Management Software"],
    features: ["JWT authentication system", "MongoDB / SQL database", "Realtime WebSockets availability", "Continuous Deployment Pipeline"],
    icon: Server,
    glowColor: "group-hover:border-yellow-500/40 group-hover:shadow-yellow-500/10",
  },
];

export default function ServicesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute left-0 bottom-1/4 w-[350px] h-[350px] bg-blue-600/5 blur-[150px] pointer-events-none" />

      {/* Header block */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-3">SERVICES OFFERINGS</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          What I Can <span className="gradient-text-electric">Build For You</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Helping businesses, startups, gyms, clinics, and personal brands establish a powerful digital presence. Choose a suitable blueprint to scale.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_DATA.map((srv) => {
          const IconComp = srv.icon;
          const isExpanded = expandedId === srv.id;
          
          return (
            <motion.div
              layout="position"
              key={srv.id}
              transition={{ layout: { duration: 0.4, type: "spring", stiffness: 120 } }}
              className={`glass-card p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between ${srv.glowColor} relative`}
            >
              {/* Corner pricing badge overlay */}
              <div className="absolute top-5 right-5 flex items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider uppercase ${
                  srv.badge === "Starter" ? "bg-blue-500/15 text-blue-400 border border-blue-500/25" :
                  srv.badge === "Professional" ? "bg-purple-500/15 text-purple-400 border border-purple-500/25" :
                  "bg-orange-500/15 text-orange-400 border border-orange-500/25"
                }`}>
                  {srv.badge}
                </span>
              </div>

              <div>
                {/* Visual Icon */}
                <div className="p-3 w-fit rounded-xl bg-white/5 border border-white/5 bg-gradient-to-tr from-white/2 mb-6 text-gray-300 group-hover:text-blue-400 transition-colors">
                  <IconComp className="w-6 h-6" />
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-white text-xl font-bold tracking-tight">{srv.title}</h3>
                  </div>
                  <div className="text-xs font-mono text-gray-500 font-bold">{srv.price}</div>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed pt-1">{srv.desc}</p>
                </div>

                {/* Bullets parameters list */}
                <ul className="space-y-2.5 my-5 border-t border-white/5 pt-4">
                  {srv.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs md:text-sm text-gray-300">
                      <ChevronRight className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Additional Expandable Details via Framer Motion AnimatePresence */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden border-t border-white/5 mt-4 pt-4 space-y-3"
                    >
                      <h4 className="text-white font-mono text-xs uppercase tracking-wider text-purple-400">Project Highlights:</h4>
                      <ul className="space-y-1.5 text-xs text-gray-400">
                        {srv.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-green-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-6 mt-auto border-t border-white/5 flex items-center justify-between gap-2.5">
                <button
                  onClick={() => toggleExpand(srv.id)}
                  className="text-xs font-mono text-gray-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>{isExpanded ? "Show Less" : "Technical Specs"}</span>
                  <ChevronRight className={`w-3.5 h-3.5 transform transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-blue-600/10 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/20 transition-all cursor-pointer"
                >
                  <span>Inquire</span>
                  <Sparkles className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Free consultation callout footer */}
      <div className="mt-14 p-6 md:p-8 rounded-3xl glass-card border border-white/5 text-center flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-left space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-purple-400 font-bold uppercase">
            <MessageCircleCode className="w-4 h-4" /> 1-on-1 strategy call
          </div>
          <h4 className="text-white text-lg md:text-xl font-bold tracking-tight">Not sure which package fits your exact model?</h4>
          <p className="text-gray-400 text-xs md:text-sm">Get custom advice based on your current scale parameters. Let’s strategize.</p>
        </div>
        <a
          href="#contact"
          className="px-6 py-3 rounded-xl bg-white text-black font-semibold text-xs tracking-wide hover:bg-zinc-200 transition-colors font-sans shrink-0 uppercase shadow-lg shadow-white/5 cursor-pointer"
        >
          Get Free Consultation
        </a>
      </div>
    </section>
  );
}
