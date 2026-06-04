"use client";

import React from "react";
import { motion } from "motion/react";

export default function WhatsAppFloat() {
  const phoneNumber = "918667541251"; // Normalized (+91 8667541251)
  const formalText = encodeURIComponent(
    "Hello Monish, I came across your portfolio website and would like to inquire about your professional software development services for a potential project. Let's connect!"
  );
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${formalText}`;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Monish on WhatsApp"
        className="relative group flex items-center gap-3 p-3 pl-4 bg-emerald-600/10 hover:bg-emerald-600 border border-emerald-500/30 hover:border-emerald-500 backdrop-blur-md rounded-full shadow-[0_8px_32px_rgba(16,185,129,0.15)] hover:shadow-[0_8px_32px_rgba(16,185,129,0.3)] transition-all duration-300"
      >
        {/* Glowing pulse rings behind icon */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/40 animate-ping opacity-60 pointer-events-none scale-105" />
        
        {/* Expandable descriptive tooltip text */}
        <span className="font-mono text-xs font-bold text-emerald-400 group-hover:text-white transition-colors select-none tracking-wider uppercase">
          Let&apos;s Chat
        </span>

        {/* WhatsApp Icon wrapper */}
        <div className="p-2 bg-emerald-500 rounded-full text-white shadow-md">
          <svg
            className="w-5 h-5 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.424 2.503 1.157 3.485l-.758 2.767 2.836-.745a5.717 5.717 0 0 0 2.533.594h.002c3.18 0 5.767-2.586 5.768-5.766.002-3.18-2.585-5.766-5.766-5.766h-.004zm0 10.424a4.618 4.618 0 0 1-2.394-.672l-.171-.102-1.776.466.474-1.724-.112-.178a4.62 4.62 0 0 1-.7-2.45c0-2.548 2.073-4.62 4.621-4.62 1.233 0 2.393.48 3.264 1.353a4.582 4.582 0 0 1 1.351 3.267c0 2.549-2.071 4.624-4.619 4.624h-.038zm2.532-3.46c-.139-.07-MIN-height-6-.818-.403-.37l-.14-.241-.122.139c-.104.12-.224.275-.276.327-.052.052-.104.07-.243.017a3.447 3.447 0 0 1-.9-.556c-.302-.27-.506-.601-.565-.7-.059-.099-.006-.153.043-.201.045-.045.099-.121.149-.181.049-.06.066-.1.099-.168.033-.066.017-.124-.008-.174-.025-.05-.224-.54-.307-.738-.081-.194-.163-.168-.224-.171l-.193-.004c-.066 0-.174.025-.266.124-.092.1-.35.342-.35.834 0 .493.359.968.409 1.034.05.066.707 1.08 1.71 1.514.239.103.424.164.57 2.1c.214.043.42.083.504.043a1.442 1.442 0 0 0 .951-.67c.081-.24.081-.448.057-.492-.023-.044-.087-.074-.225-.144z" />
            <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.459 3.413 1.261 4.867L2 22l5.302-1.391c1.391.758 2.977 1.191 4.702 1.191 5.52 0 10-4.48 10-10S17.524 2 12.004 2zm.027 18.225a8.175 8.175 0 0 1-4.172-1.144l-.299-.178-3.096.812.827-3.017-.196-.312a8.196 8.196 0 0 1-1.258-4.386c0-4.526 3.682-8.208 8.211-8.208a8.163 8.163 0 0 1 5.795 2.404 8.14 8.14 0 0 1 2.398 5.804c0 4.527-3.682 8.215-8.21 8.215h-.027z" />
          </svg>
        </div>
      </a>
    </motion.div>
  );
}
