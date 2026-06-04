"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Sparkles, Send, Loader2, Calendar, MessageSquare, Terminal } from "lucide-react";

export default function ContactSection() {
  // Form coordinates
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Corporate Website");
  const [message, setMessage] = useState("");

  // Handling submission actions
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setApiResponse(null);

    // Format a high-visibility structured message with WhatsApp formatting details
    const formattedText = `*Project Scoping Inquiry* 🚀\n\n` +
      `• *Client Name:* ${name}\n` +
      `• *Email:* ${email}\n` +
      `• *Phone:* ${phone || "Not provided"}\n` +
      `• *Selected Blueprint:* ${service}\n\n` +
      `*Detailed Project Scope:*\n${message}`;

    const whatsappUrl = `https://wa.me/918667541251?text=${encodeURIComponent(formattedText)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, service, message }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setApiResponse({ 
          success: true, 
          message: "Scoping inquiry successfully logged! Opening WhatsApp transmission channel to instantly notify Monish..." 
        });

        // Trigger safe new-window dispatch to WhatsApp
        if (typeof window !== "undefined") {
          window.open(whatsappUrl, "_blank");
        }

        // Clean out form
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        setApiResponse({ success: false, message: data.error || "Something failed. Please verify fields." });
      }
    } catch (err: any) {
      console.error(err);
      // Even if fallback API fails, let's proceed to open WhatsApp for the user
      setApiResponse({ 
        success: true, 
        message: "Network logged. Directly transmitting your details to WhatsApp now..." 
      });
      if (typeof window !== "undefined") {
        window.open(whatsappUrl, "_blank");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      {/* Background neon orbs */}
      <div className="absolute left-1/3 bottom-10 w-[300px] h-[300px] bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-10 top-1/3 w-[250px] h-[250px] bg-purple-600/5 blur-[100px] pointer-events-none opacity-40" />

      {/* Hero conversion segment: Have an Idea? Let's Build It Together */}
      <div className="text-center max-w-4xl mx-auto mb-16 space-y-6">
        <p className="text-xs font-mono text-purple-400 tracking-widest uppercase font-bold">BOOK A PROJECT</p>
        <h2 className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-white leading-tight">
          Have an Idea?<br />
          <span className="gradient-text-electric">Let&apos;s Build It Together</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
          I transform thoughts, sketches, and business spreadsheets into robust, modern, highly scalable digital platforms built to convert visitors.
        </p>

        {/* Dynamic CTA trigger elements */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            href="#contact-form"
            className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs tracking-wider uppercase transition-colors shadow-lg shadow-blue-500/10 cursor-pointer"
          >
            Start a Project Now
          </a>
          <a
            href="https://wa.me/918667541251?text=Hi%20Monish%2C%20I%20would%20like%20to%20schedule%20a%20call%20with%20you%20to%20discuss%20a%20potential%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-gray-300 hover:text-white font-medium text-xs tracking-wider uppercase transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-purple-400" />
            <span>Schedule a Call</span>
          </a>
        </div>
      </div>

      {/* Form and info grid */}
      <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch items-start mt-20">
        
        {/* Left: Contact Coordinates Card */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8 h-full">
          <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-8 flex-1">
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-purple-400 font-bold uppercase">PHYSICAL NODES &amp; COORDS</span>
              <h3 className="text-white text-xl md:text-2xl font-bold tracking-tight">Monish M</h3>
              <p className="text-gray-400 text-xs md:text-sm">Based in Hosur, available for remote collaborations globally.</p>
            </div>

            <div className="space-y-6 pt-4">
              {/* Loc */}
              <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div className="text-left text-xs md:text-sm">
                  <div className="text-gray-500 font-mono text-[10px]">CURRENT LOCALIZATION</div>
                  <div className="font-semibold text-white">Hosur, Tamil Nadu, India</div>
                </div>
              </div>

              {/* Email */}
              <a href="mailto:monidhoni0007@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div className="text-left text-xs md:text-sm">
                  <div className="text-gray-500 font-mono text-[10px]">SECURE GMAIL BOX</div>
                  <div className="font-semibold text-white">monidhoni0007@gmail.com</div>
                </div>
              </a>

              {/* Phone */}
              <a href="tel:+918667541251" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-left text-xs md:text-sm">
                  <div className="text-gray-500 font-mono text-[10px]">COMMUNICATION CHANNEL</div>
                  <div className="font-semibold text-white">+91 8667541251</div>
                </div>
              </a>
            </div>

            {/* Simulated Live status badge */}
            <div className="p-4 bg-[#07070a]/60 border border-white/5 rounded-xl flex items-center gap-3 font-mono text-xs text-gray-400">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>Current Status: Available for freelance projects and job opportunities.</span>
            </div>
          </div>
        </div>

        {/* Right: Premium Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-card p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md relative overflow-hidden">
            <h3 className="text-white text-lg md:text-xl font-bold tracking-tight mb-6 flex items-center gap-2">
              <MessageSquare className="text-purple-400" /> Dispatch Service Request
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              {/* Grid 2 names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-mono text-gray-400 uppercase font-semibold">Your Name <span className="text-purple-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Monish"
                    className="w-full bg-white/[0.03] border border-white/5 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-4 py-3.5 text-xs md:text-sm text-white placeholder-gray-600 transition-colors focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-mono text-gray-400 uppercase font-semibold">Your Email <span className="text-purple-500">*</span></label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@mail.com"
                    className="w-full bg-white/[0.03] border border-white/5 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-4 py-3.5 text-xs md:text-sm text-white placeholder-gray-600 transition-colors focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-mono text-gray-400 uppercase font-semibold">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 866..."
                    className="w-full bg-white/[0.03] border border-white/5 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-4 py-3.5 text-xs md:text-sm text-white placeholder-gray-600 transition-colors focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 col-span-1">
                  <label className="text-[10px] font-mono text-gray-400 uppercase font-semibold">Service Blueprint Needed</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/5 hover:border-white/15 focus:border-purple-500/50 rounded-xl px-4 py-3.5 text-xs md:text-sm text-white transition-colors focus:outline-none cursor-pointer"
                  >
                    <option value="Corporate Website">Business/Corporate Website</option>
                    <option value="Gym & Fitness Website">Gym &amp; Fitness Management Portal</option>
                    <option value="Clinic & Healthcare Website">Clinic Healthcare Portal</option>
                    <option value="Portfolio Website">Premium Portfolio Showcase</option>
                    <option value="Landing Page Bundle">Marketing Landing Page Bundle</option>
                    <option value="Custom SaaS Application">Custom SaaS / Full Stack Application</option>
                    <option value="Strategy consultation">General Strategy Consultation</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-gray-400 uppercase font-semibold">Detailed Project Scope <span className="text-purple-500">*</span></label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you are looking to construct, current metrics targets, or tech stack constraints..."
                  className="w-full bg-zinc-900/80 border border-white/5 hover:border-white/15 focus:border-purple-500/50 rounded-xl px-4 py-3.5 text-xs md:text-sm text-white placeholder-gray-600 transition-colors focus:outline-none resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-850 disabled:opacity-50 text-white text-xs font-mono font-bold uppercase transition-all tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/5"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>SECURE TRANSMITTING STREAM ACTIVE...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-white" />
                    <span>TRANSMIT DISPATCH SCOPING INQUIRY</span>
                  </>
                )}
              </button>

              {/* Dynamic Notification responses */}
              <AnimatePresence>
                {apiResponse && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`p-4 rounded-xl text-xs md:text-sm space-y-3 ${
                      apiResponse.success
                        ? "bg-green-500/10 border border-green-500/20 text-green-400"
                        : "bg-red-500/10 border border-red-500/20 text-red-400"
                    }`}
                  >
                    <div>{apiResponse.message}</div>
                    {apiResponse.success && (
                      <a
                        href={`https://wa.me/918667541251?text=${encodeURIComponent(
                          `*Project Scoping Inquiry* 🚀\n\n` +
                          `• *Selected Blueprint:* ${service}\n\n` +
                          `Please let me know if you would like me to resend the full scoping details. Let's chat!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex mt-1.5 items-center gap-1.5 px-4.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-mono text-[11px] font-bold uppercase rounded-lg transition-colors shadow-sm"
                      >
                        Launch WhatsApp Manually
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
