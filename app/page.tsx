"use client";

import React from "react";
import Navigation from "@/components/navigation";
import CanvasBackground from "@/components/canvas-background";
import HeroSection from "@/components/hero";
import AboutSection from "@/components/about";
import SkillsSection from "@/components/skills";
import ServicesSection from "@/components/services";
import ExperienceSection from "@/components/experience";
import ProjectsSection from "@/components/projects";
import CertificationsSection from "@/components/certifications";
import ProcessSection from "@/components/process";
import WhyHireMe from "@/components/why-hire-me";
import ResultsSection from "@/components/results";
import ContactSection from "@/components/contact";
import Footer from "@/components/footer";
import WhatsAppFloat from "@/components/whatsapp-float";

export default function Home_Page() {
  return (
    <main className="relative min-h-screen grid-overlay bg-[#050505] overflow-x-hidden selection:bg-purple-600/30 selection:text-purple-300">
      {/* Animated Atmospheric Background Glass Orbs */}
      <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute top-[45%] left-[-5%] w-[400px] h-[400px] bg-indigo-500/80 rounded-full blur-[160px] opacity-10 pointer-events-none z-0" />
      <div className="absolute top-[70%] right-[5%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[-5%] left-[-10%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[180px] pointer-events-none z-0" />

      {/* 1. Sticky Glass Navigation */}
      <Navigation />

      {/* 2. Interactive Canvas Particles Background */}
      <CanvasBackground />

      {/* 3. Cinematic Hero Segment */}
      <HeroSection />

      {/* 4. Storytelling About Module */}
      <AboutSection />

      {/* 5. Interactive Skills Matrix */}
      <SkillsSection />

      {/* 6. Agency Style Services Package Showcase */}
      <ServicesSection />

      {/* 7. Experience Timeline Footprints */}
      <ExperienceSection />

      {/* 8. Featured Interactive Projects */}
      <ProjectsSection />

      {/* 9. Verified Certification Gallery Wall */}
      <CertificationsSection />

      {/* 10. Sequential Progress Flow Diagrams */}
      <ProcessSection />

      {/* 11. Custom Why Hire Me Bento Sheets */}
      <WhyHireMe />

      {/* 12. Performance Analytics & SEO Results */}
      <ResultsSection />

      {/* 13. High-Conversion Booking Project Leads Form */}
      <ContactSection />

      {/* 14. Signature Quick Nav Social Footer */}
      <Footer />

      {/* 15. Premium Floating WhatsApp Node */}
      <WhatsAppFloat />
    </main>
  );
}
