"use client";

import React from "react";
import { Github, Linkedin, Mail, ArrowUp, Terminal } from "lucide-react";

export default function Footer() {
  const scrollBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-white/[0.01] backdrop-blur-md pt-16 pb-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
        
        {/* Left Side: Brand Logo and Tagline */}
        <div className="text-center md:text-left space-y-3.5">
          <div className="inline-flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Terminal className="w-4 h-4" />
            </div>
            <span className="font-mono text-white text-sm font-bold uppercase tracking-widest">MONISH.M</span>
          </div>
          <p className="text-gray-400 text-xs md:text-sm max-w-sm leading-relaxed">
            Crafting Digital Experiences With Code. Building high-performance websites and modern full-stack platforms with extreme detail.
          </p>
        </div>

        {/* Middle Side: Quick navigation links */}
        <div className="flex flex-wrap justify-center gap-6 text-xs font-mono text-gray-500">
          <a href="#about" className="hover:text-white transition-colors uppercase">About</a>
          <a href="#skills" className="hover:text-white transition-colors uppercase">Skills</a>
          <a href="#services" className="hover:text-white transition-colors uppercase">Services</a>
          <a href="#projects" className="hover:text-white transition-colors uppercase">Projects</a>
          <a href="#experience" className="hover:text-white transition-colors uppercase">Experience</a>
          <a href="#contact" className="hover:text-white transition-colors uppercase">Contact</a>
        </div>

        {/* Right Side: Back to top or Social anchors */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="https://github.com/monish077"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white transition-all rounded-xl"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/monish-m-01208426a/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-blue-400 transition-all rounded-xl"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:monidhoni0007@gmail.com"
            className="p-3 bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-purple-400 transition-all rounded-xl"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          
          <button
            onClick={scrollBackToTop}
            className="p-3 bg-blue-600/10 hover:bg-blue-600 border border-blue-500/20 hover:border-blue-500 text-blue-400 hover:text-white transition-all rounded-xl cursor-pointer"
            title="Back To Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Sub Footer details */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-600 uppercase">
        <span>© {new Date().getFullYear()} Monish M. All rights reserved.</span>
        <span>PROUDLY CRAFTED WITH REACT &amp; NEXT.JS APPS</span>
      </div>
    </footer>
  );
}
