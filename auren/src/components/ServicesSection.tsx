/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { servicesData } from '../data';
import { ServiceDetail } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PenTool, 
  Globe, 
  Code, 
  Cpu, 
  Workflow, 
  HeartPulse, 
  Sparkles, 
  Clock, 
  Layers, 
  Terminal,
  Palette,
  Box,
  ShoppingCart,
  Atom,
  HardDrive,
  Shield,
  Database,
  Network,
  Users,
  Smartphone,
  Link,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceToConfigure: (serviceId: string) => void;
}

export default function ServicesSection({ onSelectServiceToConfigure }: ServicesSectionProps) {
  const [expandedBriefId, setExpandedBriefId] = useState<string | null>(null);

  const getServiceIcon = (id: string, className: string) => {
    switch (id) {
      case 'ui-ux':
        return <PenTool className={className} />;
      case 'website-design':
        return <Globe className={className} />;
      case 'web-dev':
        return <Code className={className} />;
      case 'ai-dev':
        return <Cpu className={className} />;
      case 'ai-agents':
        return <Workflow className={className} />;
      case 'healthcare-apps':
        return <HeartPulse className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const getServiceColorTheme = (id: string) => {
    switch (id) {
      case 'ui-ux':
        return {
          glow: 'rgba(139, 92, 246, 0.15)', // violet
          border: 'border-violet-500/20 hover:border-violet-500/40',
          text: 'text-violet-400',
          bgGlow: 'from-violet-500/10 to-transparent'
        };
      case 'website-design':
        return {
          glow: 'rgba(6, 182, 212, 0.15)', // cyan
          border: 'border-cyan-500/20 hover:border-cyan-500/40',
          text: 'text-cyan-400',
          bgGlow: 'from-cyan-500/10 to-transparent'
        };
      case 'web-dev':
        return {
          glow: 'rgba(16, 185, 129, 0.15)', // emerald
          border: 'border-emerald-500/20 hover:border-emerald-500/40',
          text: 'text-emerald-400',
          bgGlow: 'from-emerald-500/10 to-transparent'
        };
      case 'ai-dev':
        return {
          glow: 'rgba(244, 63, 94, 0.15)', // rose
          border: 'border-rose-500/20 hover:border-rose-500/40',
          text: 'text-rose-400',
          bgGlow: 'from-rose-500/10 to-transparent'
        };
      case 'ai-agents':
        return {
          glow: 'rgba(245, 158, 11, 0.15)', // amber
          border: 'border-amber-500/20 hover:border-amber-500/40',
          text: 'text-amber-400',
          bgGlow: 'from-amber-500/10 to-transparent'
        };
      case 'healthcare-apps':
        return {
          glow: 'rgba(168, 85, 247, 0.15)', // purple
          border: 'border-purple-500/20 hover:border-purple-500/40',
          text: 'text-purple-400',
          bgGlow: 'from-purple-500/10 to-transparent'
        };
      default:
        return {
          glow: 'rgba(255, 255, 255, 0.1)',
          border: 'border-white/10 hover:border-white/30',
          text: 'text-zinc-400',
          bgGlow: 'from-zinc-500/10 to-transparent'
        };
    }
  };

  const getToolSymbol = (name: string, className: string) => {
    const lName = name.toLowerCase();
    if (lName.includes('figma')) return <Palette className={`${className} text-indigo-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('adobe') || lName.includes('principle')) return <PenTool className={`${className} text-rose-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('spline')) return <Box className={`${className} text-violet-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('framer') || lName.includes('webflow')) return <Globe className={`${className} text-cyan-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('shopify')) return <ShoppingCart className={`${className} text-amber-500 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('tailwind')) return <Layers className={`${className} text-sky-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('react native')) return <Smartphone className={`${className} text-emerald-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('react') || lName.includes('next')) return <Atom className={`${className} text-sky-400 animate-spin-slow group-hover/tool:scale-110`} />;
    if (lName.includes('node') || lName.includes('python')) return <HardDrive className={`${className} text-emerald-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('typescript') || lName.includes('hipaa') || lName.includes('shield')) return <Shield className={`${className} text-blue-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('gemini') || lName.includes('openai')) return <Sparkles className={`${className} text-yellow-400 group-hover/tool:scale-110 animate-pulse`} />;
    if (lName.includes('pytorch') || lName.includes('hugging')) return <Network className={`${className} text-rose-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('langchain')) return <Link className={`${className} text-pink-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('crewai') || lName.includes('autogen')) return <Users className={`${className} text-teal-400 group-hover/tool:scale-110 transition-transform`} />;
    if (lName.includes('pinecone') || lName.includes('chroma') || lName.includes('database') || lName.includes('fhir')) return <Database className={`${className} text-purple-400 group-hover/tool:scale-110 transition-transform`} />;
    
    return <Terminal className={`${className} text-zinc-500 group-hover/tool:text-zinc-300 transition-colors`} />;
  };

  const getBriefTemplate = (id: string) => {
    switch (id) {
      case 'ui-ux':
        return {
          title: 'SaaS Navigation Design',
          focus: 'Figma-driven prototype optimized for cognitive load',
          phases: ['Competitor visual benchmarking', 'UX architecture mapping', 'Design system token setup', 'Figma layouts feedback loops']
        };
      case 'website-design':
        return {
          title: 'Premium Studio Landing Page',
          focus: 'Framer with WebGL shader background and smooth animations',
          phases: ['Creative art direction session', 'Copywriting & visual wireframe', 'Webflow/Framer publishing layout', 'Speed benchmark & SEO checks']
        };
      case 'web-dev':
        return {
          title: 'React 19 Real-time Workspace Engine',
          focus: 'Server-side pre-rendering with robust client hydrate performance',
          phases: ['Infrastructure API endpoints design', 'State synchronization layout', 'Database indexes clustering', 'Container deployment pipeline validation']
        };
      case 'ai-dev':
        return {
          title: 'Retrieval Augmented Knowledge Catalog',
          focus: 'Document embedding synchronizations matching user credentials',
          phases: ['Instruction fine-tuning', 'Vector mapping strategy', 'Gemini SDK model fine-tuning prompt', 'Response safety filter guards alignment']
        };
      case 'ai-agents':
        return {
          title: 'Crews automation for customer desk',
          focus: 'Multi-agent coordination managing autonomous support resolution',
          phases: ['Task hierarchy charting', 'Tool declaration & function calling', 'Crew execution speed benchmarks', 'Fallback manual loop integration']
        };
      case 'healthcare-apps':
        return {
          title: 'EHR Secure Teletherapy Client Hub',
          focus: 'HIPAA validated Patient Portal linking patient biometrics',
          phases: ['FHIR data models compliance', 'Encrypted TLS web sockets synchronization', 'Visual vitals and heart rate charts', 'End-to-end security audits assessment']
        };
      default:
        return {
          title: 'Interactive Project Specification',
          focus: 'Comprehensive digital strategy assessment',
          phases: ['Discovery & user alignment', 'Prototype design', 'API orchestration', 'Release deployment validation']
        };
    }
  };

  return (
    <section id="services" className="bg-black/30 py-24 border-b border-white/5 relative backdrop-blur-[1px]">
      {/* Decorative top ambient vector radial */}
      <div className="absolute inset-0 bg-radial-at-t from-brand-purple/5 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 px-4 py-1.5 font-mono text-xs font-semibold text-brand-emerald mb-4">
              <Layers className="h-3.5 w-3.5" />
              <span>Full-Spectrum Capabilities</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              Architecting <span className="text-zinc-500">Intelligent</span> <br />Cognitive Systems
            </h2>
          </div>
          <p className="font-sans text-zinc-400 max-w-sm text-sm sm:text-base leading-relaxed text-left">
            We operate at the intersection of aesthetic design systems and high-throughput server runtimes to build structural digital leverage for your enterprise.
          </p>
        </div>

        {/* 3D-Like Glassmorphic Floating Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-glassmorphic-grid">
          {servicesData.map((service, idx) => {
            const theme = getServiceColorTheme(service.id);
            const isBriefExpanded = expandedBriefId === service.id;
            const brief = getBriefTemplate(service.id);

            return (
              <motion.div
                key={service.id}
                className={`relative flex flex-col justify-between rounded-2xl border ${theme.border} bg-white/[0.03] hover:bg-zinc-900/50 p-6.5 text-left transition-all duration-300 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden group`}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: `0 30px 60px -15px ${theme.glow}, 0 0 0 1px rgba(255, 255, 255, 0.1) inset`
                }}
                transition={{ duration: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                id={`service-card-${service.id}`}
              >
                {/* Premium Diagonal Glare sweep sheen on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms] ease-out pointer-events-none" />

                {/* Backlit Corner Radial Color Glow */}
                <div className={`absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${theme.bgGlow} filter blur-2xl opacity-40 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none`} />

                <div>
                  {/* Top Header Badge & Metas */}
                  <div className="flex items-center justify-between mb-4.5">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-white transition-all group-hover:scale-105 group-hover:border-white/20`}>
                      {getServiceIcon(service.id, 'h-5 w-5')}
                    </div>
                    <span className="font-mono text-[7.5px] uppercase tracking-widest text-zinc-500">
                      SYS_ID: {service.id.toUpperCase()}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5 mb-4">
                    <span className={`font-mono text-[9px] tracking-widest font-semibold uppercase ${theme.text}`}>
                      {service.subtitle}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>

                  {/* Highlights Checklist */}
                  <div className="space-y-2 mb-5">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-left">
                        <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/5 ${theme.text} mt-0.5`}>
                          <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="font-sans text-[11px] text-zinc-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tool Badges Component Grid */}
                  <div className="border-t border-white/5 pt-4.5 mb-5">
                    <span className="font-mono text-[8px] tracking-widest text-zinc-500 uppercase font-semibold mb-2 block">
                      Core Ecosystem Tools
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.tools.map((tool, tIdx) => (
                        <div 
                          key={tIdx} 
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.02] border border-white/5 py-1 px-2.5 text-[10px] group/tool hover:border-white/10 transition-colors"
                        >
                          {getToolSymbol(tool.name, 'h-3 w-3 shrink-0')}
                          <span className="font-sans text-xs text-zinc-300 font-medium">{tool.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Controls & Interactive Expander */}
                <div className="flex flex-col gap-2 mt-auto">
                  <div className="flex items-center justify-between border-t border-white/5 pt-3 mb-1">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-zinc-500 shrink-0" />
                      <span className="font-mono text-[9px] text-zinc-500">Duration: 2 - 5 Weeks</span>
                    </div>
                    <button
                      onClick={() => setExpandedBriefId(isBriefExpanded ? null : service.id)}
                      className="inline-flex items-center gap-1 font-mono text-[9px] text-zinc-400 hover:text-white uppercase tracking-wider transition-colors cursor-pointer select-none"
                    >
                      <span>Roadmap</span>
                      <ChevronDown className={`h-3 w-3 transition-transform ${isBriefExpanded ? 'rotate-180' : 'rotate-0'}`} />
                    </button>
                  </div>

                  {/* Animated Expandable Roadmap Brief Screen */}
                  <AnimatePresence initial={false}>
                    {isBriefExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden bg-white/[0.01] border border-white/5 rounded-xl px-3 py-2.5 space-y-2 mb-1 text-zinc-300"
                        id={`brief-tray-${service.id}`}
                      >
                        <div className="flex items-center gap-1.5 text-white font-sans text-[11px] font-bold">
                          <Terminal className={`h-3 w-3 ${theme.text}`} />
                          <span className="truncate">Sample Brief: {brief.title}</span>
                        </div>
                        <p className="text-[10px] font-sans text-zinc-400 italic font-light leading-snug">
                          Focus: {brief.focus}
                        </p>
                        <div className="space-y-1">
                          {brief.phases.map((phase, pIdx) => (
                            <div key={pIdx} className="flex gap-1.5 text-[10px] font-sans text-zinc-405 text-zinc-400">
                              <span className={`font-mono font-bold ${theme.text}`}>0{pIdx + 1}.</span>
                              <span className="truncate">{phase}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={() => onSelectServiceToConfigure(service.id)}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-white text-black hover:bg-zinc-200 py-2.5 px-4 font-sans font-bold text-xs cursor-pointer select-none shadow-md transition-all duration-300 border border-transparent hover:scale-[1.01]"
                    id={`btn-configure-${service.id}`}
                  >
                    <span>Draft Architecture & Estimate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
