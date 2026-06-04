"use client";

import React from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, FolderCheck, Cpu, Code2 } from "lucide-react";

interface Milestone {
  role: string;
  company: string;
  period: string;
  badge: string;
  items: string[];
  skills: string[];
}

const MILESTONES: Milestone[] = [
  {
    role: "Software Development Intern",
    company: "Octanet Services Pvt Ltd",
    period: "Interim Duration",
    badge: "Industry Experience",
    items: [
      "Developed responsive, pixel-perfect web applications following modern component architectures.",
      "Engineered robust reusable React components supporting multiple state parameters and animations.",
      "Integrated complex REST APIs, verifying HTTP status codes and payload encryption standards.",
      "Worked in close feedback alignment within cross-functional teams using Git version controls.",
      "Performed exhaustive testing and debugging rounds, reducing runtime bottlenecks by up to 25%."
    ],
    skills: ["React.js", "Java", "REST Integration", "Component Engineering", "Responsive CSS"],
  },
  {
    role: "Full Stack Engineer & Academic Builder",
    company: "Computer Science Engineering Paradigm",
    period: "Ongoing Journey",
    badge: "Academic Milestones",
    items: [
      "Designing complex transactional full-stack platforms including multi-user scheduling databases.",
      "Writing clean object-orientated solutions with robust, clean, and maintainable MVC patterns.",
      "Experimenting with cutting-edge CSS layouts, custom animations, and interactive SVG diagrams.",
      "Acquiring 10+ industry certifications from key developer portals verifying full-stack competencies."
    ],
    skills: ["Spring Boot", "MySQL", "Data Structures", "Tailwind CSS", "Systems Design"],
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative z-10 max-w-7xl mx-auto scroll-mt-12">
      <div className="absolute right-0 bottom-0 w-[200px] h-[200px] bg-purple-600/5 blur-[100px] pointer-events-none" />

      {/* Title segments */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-3">PROFESSIONAL FOOTPRINT</p>
        <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mb-4">
          Journey &amp; <span className="gradient-text-electric">Milestones</span>
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          A narrative compilation tracing my industrial internship work, academic system achievements, and technical roles.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-4xl mx-auto">
        {/* Continuous Dynamic Timeline Glow Bar */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent transform -translate-x-1/2 hidden md:block" />

        {/* Mobile vertical line */}
        <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent block md:hidden" />

        <div className="space-y-12">
          {MILESTONES.map((milestone, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div key={idx} className="relative flex flex-col md:flex-row items-stretch gap-8 md:gap-0">
                
                {/* Visual Circle Indicator Node */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-[#050505] border-2 border-purple-500 flex items-center justify-center z-20 shadow-lg shadow-purple-500/20 mt-1.5 animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                </div>

                {/* Left side node block */}
                <div className={`w-full md:w-1/2 pr-0 md:pr-12 pl-10 md:pl-0 text-left ${isLeft ? "md:text-right" : "md:order-last pl-10 md:pl-12"}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md hover:border-blue-500/30 transition-all duration-300 relative"
                  >
                    {/* Badge */}
                    <div className={`mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider max-w-fit uppercase ${
                      idx === 0 ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                    }`}>
                      <Calendar className="w-3 h-3" />
                      <span>{milestone.period}</span>
                    </div>

                    <h3 className="text-white text-xl font-bold tracking-tight mb-1">{milestone.role}</h3>
                    <h4 className="text-gray-300 text-sm font-semibold mb-4">{milestone.company}</h4>

                    {/* Check list bullets */}
                    <ul className={`space-y-2.5 text-gray-400 text-xs md:text-sm leading-relaxed mb-6 ${isLeft ? "md:text-right flex flex-col md:items-end" : "flex flex-col items-start"}`}>
                      {milestone.items.map((item, bIdx) => (
                        <li key={bIdx} className={`flex gap-2.5 ${isLeft ? "md:flex-row-reverse" : "flex-row"}`}>
                          <FolderCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skill tags */}
                    <div className={`flex flex-wrap gap-1.5 pt-4 border-t border-white/5 ${isLeft ? "md:justify-end" : "justify-start"}`}>
                      {milestone.skills.map((st, sIdx) => (
                        <span key={sIdx} className="px-2.5 py-0.5 text-[10px] font-mono text-gray-300 bg-white/5 border border-white/5 rounded">
                          {st}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
