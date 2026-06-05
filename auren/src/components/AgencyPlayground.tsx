/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { generateRoadmapForClient, servicesData } from '../data';
import { GeneratedRoadmap, clientInquiry } from '../types';
import { 
  Sliders, 
  Sparkles, 
  Terminal, 
  Clock, 
  DollarSign, 
  Cpu, 
  ArrowRight, 
  FileDown, 
  Check, 
  RefreshCw, 
  FolderPlus,
  Compass,
  Layout,
  Database
} from 'lucide-react';

interface AgencyPlaygroundProps {
  preselectedServiceId?: string | null;
  onNavigateToContact: () => void;
}

export default function AgencyPlayground({ preselectedServiceId, onNavigateToContact }: AgencyPlaygroundProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>(['ui-ux', 'web-dev']);
  const [briefText, setBriefText] = useState('We need a custom AI-driven diagnostic system summarizing medical protocols.');
  const [budgetTier, setBudgetTier] = useState<string>('budget-md');
  const [roadmap, setRoadmap] = useState<GeneratedRoadmap | null>(null);
  const [isAssembling, setIsAssembling] = useState(false);
  const [inquiriesList, setInquiriesList] = useState<clientInquiry[]>([]);
  const [justSubmitted, setJustSubmitted] = useState(false);

  // Sync preselectedServiceId when selected upstairs
  useEffect(() => {
    if (preselectedServiceId) {
      if (!selectedServices.includes(preselectedServiceId)) {
        setSelectedServices(prev => [...prev, preselectedServiceId]);
      }
      // Scroll smoothly to this viewport
      const timer = setTimeout(() => {
        const element = document.getElementById('playground');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [preselectedServiceId]);

  // Load submissions history from local persistence
  useEffect(() => {
    const historical = localStorage.getItem('aurentech_inquiries');
    if (historical) {
      try {
        setInquiriesList(JSON.parse(historical));
      } catch (err) {
        console.error('Inquiries read error', err);
      }
    }
  }, []);

  const handleServiceSelect = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) { // Maintain at least one selected
        setSelectedServices(prev => prev.filter(s => s !== id));
      }
    } else {
      setSelectedServices(prev => [...prev, id]);
    }
  };

  const handleBuildBlueprint = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAssembling(true);
    setRoadmap(null);

    setTimeout(() => {
      const generated = generateRoadmapForClient(selectedServices, briefText, budgetTier);
      setRoadmap(generated);
      setIsAssembling(false);
    }, 1500);
  };

  const handleSaveToPipeline = () => {
    if (!roadmap) return;
    
    const newInquiry: clientInquiry = {
      id: 'INQ-' + Math.random().toString(36).substr(2, 7).toUpperCase(),
      name: 'Simulated Prospective Client',
      email: 'kadhar6069@gmail.com', // pre-synchronized user target
      company: 'Dynamic Enterprise',
      budget: budgetTier as any,
      servicesSelected: selectedServices,
      brief: briefText,
      submittedAt: new Date().toLocaleString(),
      status: 'In Review'
    };

    const nextList = [newInquiry, ...inquiriesList];
    setInquiriesList(nextList);
    localStorage.setItem('aurentech_inquiries', JSON.stringify(nextList));

    setJustSubmitted(true);
    setTimeout(() => setJustSubmitted(false), 4500);
  };

  const exportBlueprintAsJSON = () => {
    if (!roadmap) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(roadmap, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `aurentech_agency_roadmap_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const clearPipeline = () => {
    localStorage.removeItem('aurentech_inquiries');
    setInquiriesList([]);
  };

  return (
    <section id="playground" className="bg-black/30 py-24 border-b border-white/5 relative backdrop-blur-[1px]">
      <div className="absolute inset-0 bg-radial-at-t from-brand-purple/5 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-4 py-1.5 font-mono text-xs font-semibold text-brand-purple mb-4">
              <Sliders className="h-3.5 w-3.5" />
              <span>Interactive Agency Playground</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
              Interactive Agency <span className="text-zinc-500">Architect</span>
            </h2>
          </div>
          <p className="font-sans text-zinc-400 max-w-sm text-sm sm:text-base leading-relaxed">
            Specify your technical objective and dynamically assemble budget estimates, milestones pipelines, and custom framework suggestions down below.
          </p>
        </div>

        {/* Blueprint builder workspace layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left Param Selectors Form (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-950/40 p-6 sm:p-8 rounded-2xl border border-white/15">
            <h3 className="font-display font-semibold text-white text-lg mb-6 flex items-center gap-2">
              <Terminal className="h-5 w-5 text-brand-purple" />
              <span>Blueprint Configuration</span>
            </h3>

            <form onSubmit={handleBuildBlueprint} className="space-y-6">
              {/* Select Services Target */}
              <div>
                <label className="block text-zinc-500 font-sans text-xs uppercase font-bold mb-3">
                  Scope selection (Choose multiple)
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {servicesData.map((s) => {
                    const active = selectedServices.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleServiceSelect(s.id)}
                        className={`p-3 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all duration-300 ${
                          active
                            ? 'bg-zinc-900 border-brand-purple/50 text-white'
                            : 'bg-zinc-950/50 border-white/5 text-zinc-500 hover:border-white/10 hover:bg-zinc-950'
                        }`}
                      >
                        <span className="font-display text-xs font-bold block mb-1">
                          {s.title}
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-wider block opacity-60">
                          {active ? 'Selected √' : 'Add +'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Define Project Scope Brief */}
              <div>
                <label className="block text-zinc-500 font-sans text-xs uppercase font-bold mb-3">
                  Product briefing input
                </label>
                <textarea
                  value={briefText}
                  onChange={(e) => setBriefText(e.target.value)}
                  className="w-full h-24 bg-zinc-950 rounded-xl border border-white/5 p-4 text-xs font-sans text-zinc-300 focus:outline-none focus:border-brand-purple/40 leading-relaxed resize-none"
                  placeholder="State your technical goals, integrations, and milestones here..."
                  required
                />
              </div>

              {/* Select Budget Ranges */}
              <div>
                <label className="block text-zinc-500 font-sans text-xs uppercase font-bold mb-3">
                  Target Budget Scale
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'budget-sm', label: 'Startup', range: '<$10k' },
                    { id: 'budget-md', label: 'Growth', range: '$10k-$50k' },
                    { id: 'budget-lg', label: 'Scale-up', range: '$50k-$100k' },
                    { id: 'budget-xl', label: 'Enterprise', range: '$100k+' }
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setBudgetTier(tier.id)}
                      className={`py-2 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                        budgetTier === tier.id
                          ? 'bg-gradient-to-b from-brand-purple/10 to-brand-cyan/5 border-brand-purple/50 text-white shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                          : 'bg-zinc-950/50 border-white/5 text-zinc-500 hover:border-white/10'
                      }`}
                    >
                      <span className="font-sans font-bold text-[10.5px]">{tier.label}</span>
                      <span className="font-mono text-[9px] text-zinc-500 mt-0.5">{tier.range}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons trigger compilation */}
              <button
                type="submit"
                disabled={isAssembling}
                className="w-full bg-white hover:bg-zinc-200 text-black py-3.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 select-none cursor-pointer transition-all shadow-lg"
              >
                {isAssembling ? (
                  <>
                    <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                    <span>Assembling System Parameters...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4.5 w-4.5" />
                    <span>Assemble Custom Roadmap</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Blueprint Outcome Dashboard (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* If roadmap not compiled yet */}
            {!roadmap && !isAssembling && (
              <div className="flex-1 rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center p-8 text-center bg-zinc-950/20 h-[520px]">
                <div className="h-14 w-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-500 mb-4 animate-float">
                  <Cpu className="h-6 w-6" />
                </div>
                <h4 className="font-display font-medium text-lg text-white mb-2">
                  Awaiting Architect Specifications
                </h4>
                <p className="font-sans text-xs text-zinc-400 max-w-sm leading-relaxed mb-6">
                  Select parameters in the builder system on the left, then click "Assemble Custom Roadmap" to compile live blueprints.
                </p>
                <div className="h-1 w-20 bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full" />
              </div>
            )}

            {/* If currently assembling */}
            {isAssembling && (
              <div className="flex-1 rounded-2xl border border-white/5 bg-zinc-90 w-full flex flex-col items-center justify-center p-8 text-center h-[520px]">
                <div className="h-16 w-16 bg-brand-purple/10 border border-brand-purple/30 text-brand-purple rounded-full flex items-center justify-center mb-5 animate-spin duration-300">
                  <RefreshCw className="h-6 w-6" />
                </div>
                <h4 className="font-display font-bold text-white text-lg mb-2">Analyzing Requirements Architecture</h4>
                <p className="font-sans text-xs text-zinc-400 max-w-sm leading-relaxed">
                  Referencing custom databases, coordinating technical frameworks parameters, and formatting project timeline milestones estimation...
                </p>
              </div>
            )}

            {/* If roadmap generated */}
            {roadmap && !isAssembling && (
              <div className="flex-1 bg-gradient-to-b from-zinc-900/40 via-zinc-950 to-black rounded-2xl border border-white/15 p-6 sm:p-8 flex flex-col justify-between h-[520px] overflow-y-auto">
                
                <div>
                  {/* Top indicators */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-5 mb-5 gap-4">
                    <div>
                      <span className="font-mono text-[9px] tracking-widest text-brand-purple font-black uppercase mb-1 block">
                        System Compiled Blueprint
                      </span>
                      <h4 className="font-display font-bold text-xl text-white tracking-tight">
                        Target Concept Blueprint
                      </h4>
                    </div>
                    
                    <div className="flex gap-2 w-full sm:w-auto self-stretch sm:self-auto justify-end">
                      <button 
                        onClick={exportBlueprintAsJSON}
                        className="rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white py-1.5 px-3 border border-white/5 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        title="Export blueprint schema"
                      >
                        <FileDown className="h-3.5 w-3.5" />
                        <span>JSON</span>
                      </button>
                      <button 
                        onClick={handleSaveToPipeline}
                        className={`rounded-lg py-1.5 px-3.5 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                          justSubmitted 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-white hover:bg-zinc-200 text-black shadow-lg shadow-white/5'
                        }`}
                      >
                        {justSubmitted ? <Check className="h-3.5 w-3.5" /> : <FolderPlus className="h-3.5 w-3.5" />}
                        <span>{justSubmitted ? 'Synced!' : 'Sync to Lead Hub'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Pricing and Timeline Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-zinc-900/60 p-4 border border-white/5 rounded-xl flex items-center gap-3">
                      <DollarSign className="h-8 w-8 text-brand-cyan shrink-0" />
                      <div className="flex flex-col">
                        <span className="font-sans text-[10px] text-zinc-500 uppercase font-bold tracking-wider leading-none mb-1">Cost Range Estimation</span>
                        <span className="font-mono text-base font-bold text-white tracking-tight">{roadmap.estimatedCost}</span>
                      </div>
                    </div>
                    <div className="bg-zinc-900/60 p-4 border border-white/5 rounded-xl flex items-center gap-3">
                      <Clock className="h-8 w-8 text-brand-purple shrink-0" />
                      <div className="flex flex-col">
                        <span className="font-sans text-[10px] text-zinc-500 uppercase font-bold tracking-wider leading-none mb-1">Standard Duration</span>
                        <span className="font-mono text-sm sm:text-base font-bold text-white tracking-tight">{roadmap.estimatedTimeline}</span>
                      </div>
                    </div>
                  </div>

                  {/* Suggested Technical Stack Framework Mapping */}
                  <div className="mb-6">
                    <span className="font-mono text-[9px] tracking-wider text-zinc-500 uppercase font-bold block mb-3">
                      Suggested technical stack parameters
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="bg-zinc-950 p-3 rounded-lg border border-white/5 flex gap-2">
                        <Layout className="h-4 w-4 text-brand-purple shrink-0 mt-0.5" />
                        <div className="flex flex-col">
                          <span className="font-sans text-[9px] text-zinc-500 uppercase font-bold leading-none mb-1">Client Interface</span>
                          <span className="font-sans text-[10.5px] text-zinc-300 font-semibold">{roadmap.technicalArchitecture.frontend}</span>
                        </div>
                      </div>
                      <div className="bg-zinc-950 p-3 rounded-lg border border-white/5 flex gap-2">
                        <Terminal className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                        <div className="flex flex-col">
                          <span className="font-sans text-[9px] text-zinc-500 uppercase font-bold leading-none mb-1">API Orchestration</span>
                          <span className="font-sans text-[10.5px] text-zinc-300 font-semibold">{roadmap.technicalArchitecture.backend}</span>
                        </div>
                      </div>
                      <div className="bg-zinc-950 p-3 rounded-lg border border-white/5 flex gap-2">
                        <Database className="h-4 w-4 text-brand-magenta shrink-0 mt-0.5" />
                        <div className="flex flex-col">
                          <span className="font-sans text-[9px] text-zinc-500 uppercase font-bold leading-none mb-1">Unified Storage</span>
                          <span className="font-sans text-[10.5px] text-zinc-300 font-semibold">{roadmap.technicalArchitecture.database}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Roadmap Step Delivery phases tracking list */}
                  <div>
                    <span className="font-mono text-[9px] tracking-wider text-zinc-500 uppercase font-bold block mb-3">
                      Project Release Lifecycle phases
                    </span>
                    <div className="space-y-3">
                      {roadmap.steps.map((st, idx) => (
                        <div key={idx} className="bg-zinc-950 border border-white/5 p-4 rounded-xl">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2.5 gap-1.5">
                            <h5 className="font-display font-bold text-xs text-white">
                              {st.phase}: {st.title}
                            </h5>
                            <span className="font-mono text-[9px] text-zinc-500 italic bg-zinc-900 border border-white/10 px-2.5 py-0.5 rounded-full">
                              {st.duration}
                            </span>
                          </div>
                          <div className="space-y-1.5 pl-1.5 border-l border-brand-purple/20">
                            {st.deliverables.map((dl, i) => (
                              <div key={i} className="flex gap-2 items-start text-zinc-400">
                                <span className="font-mono text-zinc-650 shrink-0 text-brand-purple text-[10px] leading-none mt-0.5">•</span>
                                <span className="font-sans text-[11px] leading-relaxed">{dl}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Submit to Contact CTA redirect */}
                <div className="border-t border-white/5 pt-5 mt-6 flex justify-between items-center bg-zinc-900/20 px-3 py-2.5 rounded-xl">
                  <div className="flex flex-col">
                    <span className="font-sans font-bold text-xs text-zinc-300">Ready to secure resource scheduling?</span>
                    <span className="font-sans text-[10px] text-zinc-500">Lock in dates and request formal contract specifications.</span>
                  </div>
                  <button 
                    onClick={onNavigateToContact}
                    className="font-sans text-xs text-brand-cyan hover:text-white font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Finalize Brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            )}

            {/* Persistent CRM Sync Lead Database Panel (Only if inquiries exist) */}
            {inquiriesList.length > 0 && (
              <div className="mt-8 bg-zinc-900/30 border border-white/10 rounded-2xl p-5 sm:p-6 animate-fade-in text-left">
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
                    <h5 className="font-display font-extrabold text-sm text-white tracking-tight">
                      Simulated CRM Leads Pipeline Directory
                    </h5>
                  </div>
                  <button 
                    onClick={clearPipeline}
                    className="font-sans text-[10px] text-zinc-500 hover:text-white cursor-pointer"
                  >
                    Clear Pipeline Logs
                  </button>
                </div>
                
                <div className="space-y-3.5 max-h-40 overflow-y-auto">
                  {inquiriesList.map((inq) => (
                    <div key={inq.id} className="bg-zinc-950 p-3.5 rounded-xl border border-white/5 text-xs font-sans flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-brand-purple font-bold uppercase">{inq.id}</span>
                          <span className="text-zinc-500">•</span>
                          <span className="font-semibold text-zinc-300">{inq.company || 'Private Inc'}</span>
                        </div>
                        <p className="text-zinc-400 font-sans text-xs italic line-clamp-1 max-w-md">
                          "{inq.brief}"
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0自 w-full sm:w-auto justify-between sm:justify-end">
                        <span className="font-mono text-[10px] text-zinc-500">{inq.submittedAt.split(',')[0]}</span>
                        <div className="inline-flex items-center gap-1 bg-brand-purple/10 border border-brand-purple/30 text-brand-purple rounded-md py-0.5 px-2.5 text-[9px] font-mono uppercase font-bold">
                          {inq.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
