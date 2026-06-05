/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ServicesSection from './components/ServicesSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import AgencyPlayground from './components/AgencyPlayground';
import ContactSection from './components/ContactSection';
import ThreeDBackground from './components/ThreeDBackground';
import ClientInteractionHub from './components/ClientInteractionHub';
import ScrollReveal from './components/ScrollReveal';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Terminal, 
  ArrowRight, 
  CheckCircle, 
  Zap, 
  Cpu, 
  Layers, 
  Activity, 
  Award,
  BookOpen,
  Mail,
  MessageSquare,
  Video,
  Database,
  Mic,
  Bolt,
  Brain,
  Check,
  Server
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedServiceIdForPlayground, setSelectedServiceIdForPlayground] = useState<string | null>(null);

  // Sync scroll positions of viewports to set active header highlights
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      const viewports = ['home', 'services', 'case-studies', 'playground', 'contact'];

      for (const vp of viewports) {
        const el = document.getElementById(vp);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(vp);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const handleSelectServiceForPlayground = (serviceId: string) => {
    setSelectedServiceIdForPlayground(serviceId);
    navigateToSection('playground');
    // Clear trigger after navigation to allow repeat clicks
    setTimeout(() => {
      setSelectedServiceIdForPlayground(null);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen bg-cyber-matrix font-sans text-zinc-300 selection:bg-brand-purple/30 selection:text-white overflow-x-hidden" id="container">
      
      {/* Universal Sticky Navigation Header */}
      <Header 
        activeSection={activeSection} 
        onNavigate={navigateToSection}
        onOpenConsultation={() => handleSelectServiceForPlayground('ui-ux')}
      />

      {/* 1. IMMERSIVE HERO SECTION */}
      <section 
        id="home" 
        className="relative pt-32 pb-24 overflow-hidden border-b border-white/5 flex items-center min-h-[90vh]"
      >
        {/* Clean, spacious ambient top backlit glow */}
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-brand-purple/10 to-transparent pointer-events-none" />


        <div className="mx-auto max-w-7xl px-6 relative z-10 w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
            
            {/* Left Primary Display Slogan (7 cols) */}
            <div className="lg:col-span-7 max-w-2xl text-left" id="hero-slogan-block">
              
              {/* Premium Label */}
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 py-1.5 px-4 font-mono text-[10px] tracking-wider text-brand-cyan font-bold uppercase mb-6 animate-pulse">
                <Sparkles className="h-3.5 w-3.5 text-brand-cyan animate-pulse" />
                <span>Next-Generation Cognitive Engineering</span>
              </div>
 
              {/* Bold Title Display - Arranged beautifully on load */}
              <div className="mb-6">
                <span className="block text-xs font-mono tracking-[0.4em] text-brand-purple uppercase mb-4">
                  Autonomous Web Systems
                </span>
                
                {/* Staggered letter layout for extreme aesthetic fidelity */}
                <h1 className="font-display font-black tracking-tight text-white leading-none flex flex-wrap items-center gap-x-1 sm:gap-x-1.5">
                  <span className="flex">
                    {Array.from("AUREN").map((char, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                  
                  <span className="flex">
                    {Array.from(".TECH").map((char, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.6, delay: (index + 5) * 0.06, ease: "easeOut" }}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-cyan tracking-tight"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                </h1>

                <span className="block text-base sm:text-lg md:text-xl text-zinc-400 font-medium tracking-tight mt-6 max-w-md">
                  Crafting elite aesthetic-grade design and robust neural software.
                </span>
              </div>

              {/* Description */}
              <p className="font-sans text-sm sm:text-base text-zinc-400 mb-8 max-w-lg leading-relaxed">
                Auren.tech is an elite creative design & full-stack development agency. We empower organizations globally with intelligent software products, custom LLM solutions, and visually flawless user experiences.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigateToSection('playground')}
                  className="group flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-zinc-200 text-black px-6 py-4 font-sans text-xs font-bold transition-all cursor-pointer shadow-lg shadow-white/5 select-none"
                  id="hero-cta-playground"
                >
                  <span>Launch Agency Playground</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => navigateToSection('case-studies')}
                  className="flex items-center justify-center gap-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-zinc-300 hover:text-white border border-white/10 px-6 py-4 font-sans text-xs font-semibold cursor-pointer transition-all select-none"
                  id="hero-cta-portfolio"
                >
                  <span>Explore Cases</span>
                </button>
              </div>

            </div>

            {/* Right Interactive Device Showcase Layout (5 cols) */}
            <div className="lg:col-span-5" id="hero-widget-block">
              <ClientInteractionHub />
            </div>

          </div>

          {/* Bottom Statistics Highlight Panels Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24 border-t border-white/5 pt-12" id="hero-stats-row">
            {[
              { label: 'Active Projects', val: '120+', detail: 'Global enterprise solutions' },
              { label: 'AI Models Deployed', val: '40+', detail: 'Autonomous agents chains' },
              { label: 'Client Retention Rate', val: '98%', detail: 'Exquisite delivery satisfaction' },
              { label: 'System SLA Uptime', val: '99.98%', detail: 'Fault-tolerant edge containers' }
            ].map((st, i) => (
              <div key={i} className="flex flex-col text-left">
                <span className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-1">
                  {st.val}
                </span>
                <span className="font-sans text-xs font-semibold text-zinc-400 block mb-0.5">
                  {st.label}
                </span>
                <span className="font-sans text-[10px] text-zinc-600">
                  {st.detail}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <ScrollReveal>
        <ServicesSection onSelectServiceToConfigure={handleSelectServiceForPlayground} />
      </ScrollReveal>

      {/* 3. CASE STUDIES SECTION */}
      <ScrollReveal>
        <CaseStudiesSection />
      </ScrollReveal>

      {/* 4. WORKSPACE AGENCY PLAYGROUND */}
      <ScrollReveal>
        <AgencyPlayground 
          preselectedServiceId={selectedServiceIdForPlayground}
          onNavigateToContact={() => navigateToSection('contact')}
        />
      </ScrollReveal>

      {/* 5. CONTACT FORM SECTION */}
      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>

      {/* 6. PRISTINE AGENCY FOOTER */}
      <footer className="bg-black py-16 border-t border-white/5 font-sans relative z-10" id="footer">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          
          <div className="flex flex-col items-center md:items-start gap-2.5">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-brand-purple to-brand-cyan flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <Sparkles className="h-3.5 w-3.5 text-white animate-pulse" />
              </div>
              <span className="font-display text-base font-bold tracking-tight text-white">
                auren<span className="text-brand-cyan font-black">.tech</span>
              </span>
            </div>
            <p className="font-sans text-[11px] text-zinc-500 max-w-sm">
              We empower modern entities with elite visual-grade frameworks and stable full-stack systems.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-zinc-400">
            <button onClick={() => navigateToSection('services')} className="hover:text-white cursor-pointer transition-colors">Services</button>
            <button onClick={() => navigateToSection('case-studies')} className="hover:text-white cursor-pointer transition-colors">Case Studies</button>
            <button onClick={() => navigateToSection('playground')} className="hover:text-white cursor-pointer transition-colors">Agency Architect</button>
            <button onClick={() => navigateToSection('contact')} className="hover:text-white cursor-pointer transition-colors">Contact</button>
          </div>

          <p className="font-sans text-[10px] text-zinc-650 text-zinc-600 font-light">
            &copy; 100% client copy | 2026 auren.tech Creative Labs. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}
