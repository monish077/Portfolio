"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Terminal, Cpu, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "py-4 bg-white/[0.04] backdrop-blur-md border-b border-white/10" 
        : "py-6 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Branding code signature logo */}
        <a href="#hero" className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2.5 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="text-left font-mono leading-none">
            <span className="text-white font-extrabold text-sm tracking-tighter">MONISH.M</span>
            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">FULL_STACK</div>
          </div>
        </a>

        {/* Desktop Anchor Navigation targets */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-400 hover:text-white text-xs font-mono tracking-wider transition-colors uppercase cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-blue-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Consultation Callout Button */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            className="group px-4.5 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider text-white border border-white/10 hover:border-blue-500/40 bg-[#0a0a0c] hover:bg-blue-600/10 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Consult Now</span>
            <ArrowUpRight className="w-4.5 h-4.5 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile menu triggers */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-gray-400 hover:text-white transition-colors cursor-pointer p-1.5 rounded-lg border border-white/5"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass-card border-b border-white/5 bg-[#050505]/95 shadow-2xl p-6 space-y-4 focus:outline-none z-40 transition-all">
          <div className="flex flex-col gap-4 text-left">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMobileMenu}
                className="text-gray-300 hover:text-white text-sm font-mono tracking-wider uppercase transition-colors border-b border-white/5 pb-2.5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="w-full text-center py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-500 transition-colors"
            >
              GET CALL CONSULTATION
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
