/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { caseStudiesData } from '../data';
import { CaseStudy } from '../types';
import { 
  Award, 
  MapPin, 
  Activity, 
  Check, 
  ShieldAlert, 
  UserPlus, 
  Send, 
  Search, 
  Sliders, 
  Tv, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  Clock,
  HeartPulse,
  Terminal,
  FileDown
} from 'lucide-react';

export default function CaseStudiesSection() {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(caseStudiesData[0].id);
  const activeCase = caseStudiesData.find(c => c.id === selectedCaseId) || caseStudiesData[0];

  // Talitrix Interactive State
  const [talitrixStatus, setTalitrixStatus] = useState<'Normal' | 'Breach Warning'>('Normal');
  const [talitrixHeart, setTalitrixHeart] = useState<number>(76);
  const [talitrixGPS, setTalitrixGPS] = useState<{lat: number, lng: number}>({lat: 33.7490, lng: -84.3880}); // Atlanta coordinates
  const [talitrixLogs, setTalitrixLogs] = useState<string[]>(['Smart band state synchronized', 'Telemetry stream standard']);

  // Blue Standard State
  const [blueCoName, setBlueCoName] = useState('Green Horizon hospitality');
  const [bluePlasticsScore, setBluePlasticsScore] = useState(85);
  const [blueMaterialsScore, setBlueMaterialsScore] = useState(70);
  const [blueVerificationHash, setBlueVerificationHash] = useState('');
  const [blueCertificateGenerated, setBlueCertificateGenerated] = useState(false);

  // Clinix AI State (Simulated Chat)
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'nurse', text: string, triageLevel?: 'Normal' | 'Medium' | 'Critical' }>>([
    { sender: 'nurse', text: 'Hello, I am Clinix AI, your digital triage nurse companion. How can I help you today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // OWASP State (Security Vector)
  const [owaspSearch, setOwaspSearch] = useState('');
  const [owaspExploitability, setOwaspExploitability] = useState(6.5);
  const [owaspImpact, setOwaspImpact] = useState(7.0);
  const [owaspPrevalence, setOwaspPrevalence] = useState(5.0);

  // Vidzee State (Script workshop)
  const [vidzeeGenre, setVidzeeGenre] = useState('sci-fi');
  const [vidzeeMood, setVidzeeMood] = useState('mysterious');
  const [vidzeeHero, setVidzeeHero] = useState('Nova Core');
  const [generatedScript, setGeneratedScript] = useState<Array<{ scene: string, dialogue: string, action: string }>>([]);

  // Telemetry simulation loops
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (selectedCaseId === 'talitrix') {
      interval = setInterval(() => {
        // Randomly float coordinates and heart rate slightly
        setTalitrixHeart(prev => Math.floor(Math.min(prev + (Math.random() > 0.5 ? 2 : -2), 120)));
        setTalitrixGPS(prev => {
          const latShift = (Math.random() - 0.5) * 0.0005;
          const lngShift = (Math.random() - 0.5) * 0.0005;
          
          let nextLat = prev.lat + latShift;
          let nextLng = prev.lng + lngShift;

          // Exceed arbitrary boundary to trigger warning
          const thresholdDistance = 0.001;
          const diffLat = Math.abs(nextLat - 33.7490);
          if (diffLat > thresholdDistance) {
            setTalitrixStatus('Breach Warning');
            setTalitrixLogs(prevLogs => [
              `[Geofence Violation] GPS coordinates exceeded threshold boundary: ${nextLat.toFixed(5)}, ${nextLng.toFixed(5)}`,
              ...prevLogs.slice(0, 4)
            ]);
          } else {
            setTalitrixStatus('Normal');
            if (Math.random() > 0.7) {
              setTalitrixLogs(prevLogs => [
                `[Ping] Heart rate: ${talitrixHeart}bpm | Battery: 94%`,
                ...prevLogs.slice(0, 4)
              ]);
            }
          }

          return { lat: nextLat, lng: nextLng };
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [selectedCaseId, talitrixHeart]);


  // Blue Standard generation script
  const generateBlueCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    const hash = 'ESG-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setBlueVerificationHash(hash);
    setBlueCertificateGenerated(true);
  };

  // Clinix triage nurse simulation chatbot responses
  const triageKeywords = [
    { key: 'chest', response: 'WARNING: Chest tightness or breathing shortness requires immediate professional emergency assessment. Please go to the nearest emergency room.', level: 'Critical' },
    { key: 'breath', response: 'WARNING: Shortness of breath can turn severe. Keep sitting upright, stay calm, and consider visiting an urgent care facility immediately.', level: 'Critical' },
    { key: 'headache', response: 'Headaches are commonly caused by dehydration or muscle tension. Keep hydrated and sit in a dark room. If it stays severe, consult standard practitioners.', level: 'Normal' },
    { key: 'stomach', response: 'Stomach soreness could stem from minor indigestion. Avoid solid foods for a couple of hours and drink sips of water. Seek medical consultation if pain spreads.', level: 'Medium' },
    { key: 'fever', response: 'Fevers indicate minor body immune defenses combating pathogens. Rest comfortably. Take fever reducer medications if needed, and monitor indicators.', level: 'Medium' }
  ];

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lowered = userMsg.toLowerCase();
      let matchedResponse = "I have recorded your symptoms. To help me triage effectively, are you currently undergoing any sudden severe pain, chest congestion, or visual blurring?";
      let triageLevel: 'Normal' | 'Medium' | 'Critical' = 'Normal';

      for (const t of triageKeywords) {
        if (lowered.includes(t.key)) {
          matchedResponse = t.response;
          triageLevel = t.level as any;
          break;
        }
      }

      setChatMessages(prev => [...prev, { sender: 'nurse', text: matchedResponse, triageLevel }]);
      setIsTyping(false);
    }, 1500);
  };

  // OWASP CVE severity score formulation
  const calculateCVSS = () => {
    // Basic severity rating estimation formulas
    const score = (owaspExploitability * 0.4 + owaspImpact * 0.4 + owaspPrevalence * 0.2).toFixed(1);
    const floatVal = parseFloat(score);
    if (floatVal >= 8.5) return { score, tier: 'Critical severity', color: 'text-rose-500 bg-rose-500/10' };
    if (floatVal >= 7.0) return { score, tier: 'High hazard', color: 'text-orange-500 bg-orange-500/10' };
    if (floatVal >= 4.0) return { score, tier: 'Medium threat', color: 'text-amber-500 bg-amber-500/10' };
    return { score, tier: 'Low priority', color: 'text-emerald-500 bg-emerald-500/10' };
  };

  // Vidzee Story structure generator
  const triggerVidzeeCompilation = () => {
    let structure: Array<{ scene: string, dialogue: string, action: string }> = [];
    if (vidzeeGenre === 'sci-fi') {
      structure = [
        {
          scene: 'Intro: The Horizon Edge',
          dialogue: `"${vidzeeHero}, warning indicators suggest localized quantum nodes are degrading," warns the central intelligence system.`,
          action: 'Eerie dim lighting flashes inside the terminal container. Ambient glowing sparks slide through background vents.'
        },
        {
          scene: 'Crisis: Star Core Destabilization',
          dialogue: `"${vidzeeHero}: Adjust the magnetic shields, now!"`,
          action: 'Huge dynamic visual screens zoom out. Deep gravity stabilizers rumble with cosmic forces.'
        }
      ];
    } else if (vidzeeGenre === 'corporate') {
      structure = [
        {
          scene: 'Intro: The Neo-Audit Hub',
          dialogue: `"${vidzeeHero}, our standard sustainability indexes have cleared compliance," notes the legal advisor.`,
          action: 'A highly sleek boardroom is displayed with sweeping landscape glass backdrops.'
        },
        {
          scene: 'Crisis: Data Security Challenge',
          dialogue: `"${vidzeeHero}: Validate the threat scores in the vulnerability catalog."`,
          action: 'Audit logs flash across transparent display panels as threat indicators stabilize.'
        }
      ];
    } else {
      // thriller
      structure = [
        {
          scene: 'Intro: Shadows at Midnight',
          dialogue: `"${vidzeeHero}, footsteps detected on geofence perimeter three," alerts the control gateway.`,
          action: 'Rain runs down security cameras under a glowing neon urban skyline.'
        },
        {
          scene: 'Crisis: Out of Bounds Trigger',
          dialogue: `"${vidzeeHero}: Silence the alarms, they are already inside."`,
          action: 'Deep shadows shift behind a locked heavy metal door as security metrics spike.'
        }
      ];
    }
    setGeneratedScript(structure);
  };

  const getOWASPVulnerabilities = () => {
    const list = [
      { code: 'A01:2021', name: 'Broken Access Control', expl: 8.5, imp: 9.0, prev: 7.5 },
      { code: 'A02:2021', name: 'Cryptographic Failures', expl: 7.2, imp: 8.5, prev: 6.0 },
      { code: 'A03:2021', name: 'Injection Faults', expl: 9.1, imp: 8.0, prev: 5.5 },
      { code: 'A04:2021', name: 'Insecure Design', expl: 5.0, imp: 7.5, prev: 8.0 },
      { code: 'A05:2021', name: 'Security Misconfiguration', expl: 8.0, imp: 7.0, prev: 6.5 }
    ];
    return list.filter(item => item.name.toLowerCase().includes(owaspSearch.toLowerCase()));
  };

  return (
    <section id="case-studies" className="bg-black/40 py-24 border-b border-white/5 relative backdrop-blur-[1px]">
      <div className="absolute inset-0 bg-radial-at-b from-brand-cyan/5 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10 font-sans">

        {/* Header Title */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 px-4 py-1.5 font-mono text-xs font-semibold text-brand-cyan mb-4 animate-pulse">
            <Award className="h-3.5 w-3.5" />
            <span>Proprietary Systems & Incubator Labs</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Our Proprietary <span className="text-zinc-500">Frameworks</span>
          </h2>
          <p className="font-sans text-zinc-400 text-sm sm:text-base leading-relaxed">
            Witness the performance metrics of high-frequency cognitive modules built natively by Aurentech. Pick any incubator system below to launch its interactive simulation sandbox.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
          {caseStudiesData.map((study) => (
            <button
              key={study.id}
              onClick={() => setSelectedCaseId(study.id)}
              className={`rounded-xl p-4 text-left border relative transition-all duration-300 transform hover:scale-[1.02] cursor-pointer ${
                selectedCaseId === study.id
                  ? 'bg-zinc-900 border-white/15'
                  : 'bg-zinc-950/40 border-white/5 hover:border-white/10 hover:bg-zinc-950'
              }`}
            >
              <span className="block font-sans text-xs font-bold text-zinc-400 leading-none mb-1.5">
                {study.client}
              </span>
              <span className={`block font-display text-sm font-bold tracking-tight transition-colors ${
                selectedCaseId === study.id ? 'text-white' : 'text-zinc-500'
              }`}>
                {study.title}
              </span>
              {selectedCaseId === study.id && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-purple via-brand-cyan to-brand-magenta rounded-b-xl" />
              )}
            </button>
          ))}
        </div>

        {/* Study Focus Work Space Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left Core Case Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9px] tracking-widest text-brand-purple font-bold uppercase mb-2 block">
                {activeCase.category}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-5 leading-tight">
                {activeCase.heroText}
              </h3>

              <div className="mb-6 bg-zinc-900/50 rounded-xl p-5 border border-white/5">
                <span className="font-sans text-xs font-bold text-zinc-400 block mb-2">Industry Landscape</span>
                <span className="font-sans text-sm text-zinc-300 leading-relaxed block">{activeCase.industry}</span>
              </div>

              <div className="space-y-5 mb-8">
                <div>
                  <span className="font-sans text-xs font-bold text-zinc-400 block mb-1">The Challenge</span>
                  <p className="font-sans text-xs text-zinc-300 leading-relaxed">{activeCase.challenge}</p>
                </div>
                <div>
                  <span className="font-sans text-xs font-bold text-zinc-400 block mb-1">The Custom Solution</span>
                  <p className="font-sans text-xs text-zinc-300 leading-relaxed">{activeCase.solution}</p>
                </div>
              </div>

              <div>
                <span className="font-sans text-xs font-bold text-zinc-400 block mb-3">Key Results Delivered</span>
                <div className="space-y-2.5">
                  {activeCase.results.map((res, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="flex h-5 w-5 bg-brand-cyan/10 rounded-full items-center justify-center text-brand-cyan shrink-0 mt-0.5">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </div>
                      <p className="font-sans text-xs text-zinc-300">{res}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2">
              {activeCase.technologies.map((tech, idx) => (
                <span key={idx} className="font-mono text-[9px] rounded-md bg-zinc-900 border border-white/5 py-1 px-2 text-zinc-400 font-semibold uppercase">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Live Interactive Prototype Simulated View (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-black overflow-hidden shadow-2xl relative flex flex-col h-[520px]">
              
              {/* Sleek Browser Header Layout */}
              <div className="bg-zinc-900 border-b border-white/5 py-3.5 px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>
                <div className="rounded-md bg-zinc-950 border border-white/5 py-1 px-4 text-[10px] font-mono text-zinc-500 w-1/2 text-center overflow-hidden text-ellipsis whitespace-nowrap">
                  aurentech.tech / labs / {activeCase.id}
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-brand-cyan bg-brand-cyan/10 py-1 px-2.5 rounded-sm uppercase tracking-wider font-bold leading-none animate-pulse">
                  <span className="h-1.5 w-1.5 bg-brand-cyan rounded-full" />
                  <span>Interactive Applet</span>
                </div>
              </div>

              {/* LIVE SIMULATOR WORKSPACES */}
              <div className="p-6 sm:p-8 flex-1 overflow-y-auto bg-zinc-950/20">
                
                {/* 1. TALITRIX WORKSPACE */}
                {selectedCaseId === 'talitrix' && (
                  <div className="flex flex-col h-full justify-between" id="talitrix-workspace">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white mb-1 flex items-center gap-2">
                        <Activity className="h-5 w-5 text-zinc-400" />
                        <span>Continuous Biosensor Telemetry Hub</span>
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 mb-5">
                        Continuous medical signal monitoring and probation geofencing. (Updates live every 3s).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      
                      {/* Band Heart Rate Card */}
                      <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <HeartPulse className="h-8 w-8 text-rose-500 animate-pulse" />
                          <div className="flex flex-col">
                            <span className="font-sans text-[10px] uppercase font-bold tracking-wider text-zinc-500">Live Heart Rate</span>
                            <span className="font-mono text-xl font-bold text-white">{talitrixHeart} <span className="text-xs text-zinc-500">bpm</span></span>
                          </div>
                        </div>
                        <div className="h-8 w-12 flex items-end gap-0.5">
                          {/* Minimal bar graph */}
                          <div className="w-1.5 bg-rose-500/40 rounded-t-sm" style={{height: '40%'}} />
                          <div className="w-1.5 bg-rose-500/60 rounded-t-sm" style={{height: '60%'}} />
                          <div className="w-1.5 bg-rose-500/30 rounded-t-sm" style={{height: '35%'}} />
                          <div className="w-1.5 bg-rose-500 animate-pulse rounded-t-sm" style={{height: '85%'}} />
                        </div>
                      </div>

                      {/* Status Card */}
                      <div className={`p-4 rounded-xl border transition-all ${
                        talitrixStatus === 'Breach Warning'
                          ? 'bg-rose-950/20 border-rose-500/30'
                          : 'bg-zinc-900/60 border-white/5'
                      }`}>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="font-sans text-[10px] uppercase font-bold tracking-wider text-zinc-500">Geofence Status</span>
                            <span className={`font-display text-sm font-bold ${
                              talitrixStatus === 'Breach Warning' ? 'text-rose-400' : 'text-emerald-400'
                            }`}>{talitrixStatus}</span>
                          </div>
                          <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                            talitrixStatus === 'Breach Warning' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            <MapPin className="h-4.5 w-4.5" />
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Simulation Coordinates Log Viewer */}
                    <div className="flex-1 bg-zinc-950 border border-white/5 rounded-xl p-4 font-mono text-[10px] text-zinc-400 flex flex-col justify-between">
                      <div>
                        <span className="block font-bold text-zinc-500 mb-2 font-sans tracking-wide uppercase text-[9px]">
                          Secure Device System Logs
                        </span>
                        <div className="space-y-1.5 max-h-32 overflow-y-auto">
                          {talitrixLogs.map((log, idx) => (
                            <div key={idx} className={`leading-relaxed ${
                              log.includes('[Geofence Violation]') ? 'text-rose-400 font-bold' : 'text-zinc-500'
                            }`}>
                              [{new Date().toLocaleTimeString()}] {log}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="text-zinc-500 border-t border-white/5 pt-3 flex justify-between items-center mt-2">
                        <span>Atlanta Node: (GPS: {talitrixGPS.lat.toFixed(5)}, {talitrixGPS.lng.toFixed(5)})</span>
                        <span className="uppercase text-[8px] bg-zinc-900 border border-white/5 px-2 py-0.5 rounded-sm">Device active</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. BLUE STANDARD WORKSPACE */}
                {selectedCaseId === 'blue-standard' && (
                  <div className="flex flex-col h-full justify-between" id="blue-standard-workspace">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white mb-1">
                        Verifiable ESG Ocean Certificate Issuer
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 mb-5">
                        Supply chain marine compliance audit and certificate generator matching eco standard rules.
                      </p>
                    </div>

                    {!blueCertificateGenerated ? (
                      <form onSubmit={generateBlueCertificate} className="space-y-4 bg-zinc-900/40 border border-white/5 rounded-xl p-5">
                        <div>
                          <label className="block font-sans text-[10px] uppercase font-bold text-zinc-400 mb-2">Company Name</label>
                          <input 
                            type="text" 
                            value={blueCoName}
                            onChange={(e) => setBlueCoName(e.target.value)}
                            className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-brand-purple/40"
                            placeholder="Enter enterprise title"
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block font-sans text-[10px] uppercase font-bold text-zinc-400 mb-1.5">Plastics reduction ({bluePlasticsScore}%)</label>
                            <input 
                              type="range" 
                              min="0" max="100" 
                              value={bluePlasticsScore}
                              onChange={(e) => setBluePlasticsScore(Number(e.target.value))}
                              className="w-full accent-brand-purple cursor-pointer bg-zinc-800 rounded-lg h-2"
                            />
                          </div>
                          <div>
                            <label className="block font-sans text-[10px] uppercase font-bold text-zinc-400 mb-1.5">Eco Packing ({blueMaterialsScore}%)</label>
                            <input 
                              type="range" 
                              min="0" max="100" 
                              value={blueMaterialsScore}
                              onChange={(e) => setBlueMaterialsScore(Number(e.target.value))}
                              className="w-full accent-brand-cyan cursor-pointer bg-zinc-800 rounded-lg h-2"
                            />
                          </div>
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-white hover:bg-zinc-200 text-black py-3 rounded-lg font-sans text-xs font-semibold select-none cursor-pointer transition-colors"
                        >
                          Execute Audit & Issue Certificate
                        </button>
                      </form>
                    ) : (
                      <div className="bg-gradient-to-br from-cyan-950/20 via-zinc-900/60 to-blue-950/20 border border-cyan-500/20 rounded-xl p-6 sm:p-8 flex flex-col justify-between h-72 relative">
                        
                        {/* Certificate watermark seal */}
                        <div className="absolute top-4 right-4 h-20 w-20 border-4 border-dashed border-cyan-500/20 rounded-full flex items-center justify-center font-mono text-[8px] text-cyan-500/40 font-bold uppercase rotate-12">
                          VERIFIED ESG
                        </div>

                        <div className="relative">
                          <span className="font-mono text-[9px] tracking-widest text-cyan-400 bg-cyan-400/10 px-2.5 py-1 rounded inline-block uppercase font-bold leading-none mb-3">
                            Verifiable Certificate
                          </span>
                          <h5 className="font-display font-extrabold text-xl text-white tracking-tight leading-tight mb-2">
                            {blueCoName}
                          </h5>
                          <p className="font-sans text-xs text-zinc-400 max-w-sm mb-4">
                            Officially audited and validated sustainable logistics conforming to oceanic-global standards directory benchmarks.
                          </p>
                        </div>

                        <div className="flex items-end justify-between border-t border-cyan-500/20 pt-4 mt-2">
                          <div className="flex flex-col">
                            <span className="font-sans text-[9px] text-zinc-500 uppercase font-bold">Credential Hash</span>
                            <span className="font-mono text-xs text-zinc-300 font-bold">{blueVerificationHash}</span>
                          </div>
                          <div className="flex gap-4">
                            <div className="text-right">
                              <span className="font-sans text-[9px] text-zinc-500 uppercase font-bold">Plastic Audit</span>
                              <span className="font-sans font-extrabold text-xs text-emerald-400 block">{bluePlasticsScore}/100</span>
                            </div>
                            <div className="text-right">
                              <span className="font-sans text-[9px] text-zinc-500 uppercase font-bold">Packing Audit</span>
                              <span className="font-sans font-extrabold text-xs text-emerald-400 block">{blueMaterialsScore}/100</span>
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={() => setBlueCertificateGenerated(false)}
                          className="mt-4 text-center font-sans text-[10px] text-zinc-500 hover:text-white cursor-pointer transition-colors hover:underline"
                        >
                          Generate another certificate
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. CLINIX AI CHAT WORKSPACE */}
                {selectedCaseId === 'clinix-ai' && (
                  <div className="flex flex-col h-full justify-between" id="clinix-ai-workspace">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white mb-1">
                        Secure AI Triage Assistant Workspace
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 mb-4">
                        Talk to the triage model. Try: <strong className="text-brand-purple">"chest pain"</strong>, <strong className="text-brand-purple">"headache"</strong>, or <strong className="text-brand-purple">"stomach pain"</strong>.
                      </p>
                    </div>

                    {/* Chat messaging screen */}
                    <div className="flex-1 bg-zinc-950 border border-white/5 rounded-xl p-4 mb-4 flex flex-col justify-between max-h-64 overflow-y-auto space-y-3.5">
                      <div className="space-y-3">
                        {chatMessages.map((msg, idx) => (
                          <div 
                            key={idx} 
                            className={`flex flex-col max-w-[80%] ${
                              msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                            }`}
                          >
                            <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest mb-1">
                              {msg.sender === 'user' ? 'Client Patient' : 'Clinix AI Nurse'}
                            </span>
                            <div className={`p-3 rounded-xl text-xs font-sans leading-relaxed ${
                              msg.sender === 'user' 
                                ? 'bg-zinc-900 border border-white/5 text-white' 
                                : msg.triageLevel === 'Critical'
                                  ? 'bg-rose-950/20 border border-rose-500/20 text-rose-200'
                                  : msg.triageLevel === 'Medium'
                                    ? 'bg-amber-950/20 border border-amber-500/20 text-amber-200'
                                    : 'bg-zinc-900/40 border border-zinc-800 text-zinc-300'
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        ))}
                        {isTyping && (
                          <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-sans italic ml-1">
                            <span className="animate-bounce">●</span>
                            <span className="animate-bounce delay-100">●</span>
                            <span className="animate-bounce delay-200">●</span>
                            <span className="ml-1 text-[10px]">Clinix AI assessing protocol...</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Input Chat Messaging Form */}
                    <form onSubmit={handleSendChatMessage} className="flex gap-2">
                      <input 
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-4 text-xs text-white focus:outline-none focus:border-brand-purple/40"
                        placeholder="State symptoms here..."
                        disabled={isTyping}
                      />
                      <button 
                        type="submit"
                        disabled={isTyping}
                        className="bg-white hover:bg-zinc-200 text-black rounded-xl p-3 cursor-pointer transition-colors text-xs font-bold leading-none shrink-0"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                )}

                {/* 4. OWASP SECURITY CATALOG WORKSPACE */}
                {selectedCaseId === 'owasp-foundation' && (
                  <div className="flex flex-col h-full justify-between" id="owasp-workspace">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white mb-1">
                        Cyber Threat Vulnerability Matrix Web Simulator
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 mb-4">
                        Adjust parameter sliders to calculate simulated CVSS threat priority score dynamically.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5 flex-1 items-stretch">
                      
                      {/* Left: Interactive CVSS calculator */}
                      <div className="bg-zinc-905/40 border border-white/5 rounded-xl p-4.5 space-y-4">
                        <div>
                          <label className="block text-zinc-400 font-sans text-[10px] uppercase font-bold mb-1.5 flex justify-between">
                            <span>Exploitability Factor</span>
                            <span className="font-mono text-zinc-300 font-bold">{owaspExploitability} / 10</span>
                          </label>
                          <input 
                            type="range" min="1" max="10" step="0.1" 
                            value={owaspExploitability} onChange={(e) => setOwaspExploitability(parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-zinc-800 rounded-lg cursor-pointer accent-brand-purple"
                          />
                        </div>

                        <div>
                          <label className="block text-zinc-400 font-sans text-[10px] uppercase font-bold mb-1.5 flex justify-between">
                            <span>System Impact Severity</span>
                            <span className="font-mono text-zinc-300 font-bold">{owaspImpact} / 10</span>
                          </label>
                          <input 
                            type="range" min="1" max="10" step="0.1" 
                            value={owaspImpact} onChange={(e) => setOwaspImpact(parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-zinc-800 rounded-lg cursor-pointer accent-brand-cyan"
                          />
                        </div>

                        <div>
                          <label className="block text-zinc-400 font-sans text-[10px] uppercase font-bold mb-1.5 flex justify-between">
                            <span>Industry Prevalence</span>
                            <span className="font-mono text-zinc-300 font-bold">{owaspPrevalence} / 10</span>
                          </label>
                          <input 
                            type="range" min="1" max="10" step="0.1" 
                            value={owaspPrevalence} onChange={(e) => setOwaspPrevalence(parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-zinc-800 rounded-lg cursor-pointer accent-brand-magenta"
                          />
                        </div>
                      </div>

                      {/* Right: Score Output Card */}
                      <div className="bg-zinc-900/40 border border-white/5 rounded-xl p-5 flex flex-col justify-between text-center">
                        <div>
                          <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                            CALCULATED SEVERITY INDEX
                          </span>
                          <span className="font-display font-black text-6xl tracking-tight text-white block mt-3 mb-1">
                            {calculateCVSS().score}
                          </span>
                        </div>

                        <div className={`rounded-lg py-1 px-3 text-xs font-mono font-bold mx-auto leading-normal ${calculateCVSS().color}`}>
                          {calculateCVSS().tier}
                        </div>

                        <p className="font-sans text-[10.5px] text-zinc-500 max-w-[180px] mx-auto leading-normal mt-2">
                          Standard CVSS estimates designed using official OWASP alliance score grids.
                        </p>
                      </div>

                    </div>

                    {/* Simple search bar tool component */}
                    <div className="bg-zinc-950 p-3 border border-white/5 rounded-xl flex items-center gap-3">
                      <Search className="h-4 w-4 text-zinc-500 shrink-0" />
                      <input 
                        type="text"
                        value={owaspSearch}
                        onChange={(e) => setOwaspSearch(e.target.value)}
                        placeholder="Search vulnerability directory..."
                        className="flex-1 bg-transparent text-xs text-white focus:outline-none placeholder-zinc-600"
                      />
                    </div>
                  </div>
                )}

                {/* 5. VIDZEE PROMPT ENGINE WORKSPACE */}
                {selectedCaseId === 'vidzee' && (
                  <div className="flex flex-col h-full justify-between" id="vidzee-workspace">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white mb-2 flex items-center gap-2">
                        <Tv className="h-5 w-5 text-zinc-400" />
                        <span>Interactive Prompt Scene Orchestrator</span>
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 mb-4">
                        Coordinate story parameters to generate a live script treatment in tabular sequencing layout.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                      <div>
                        <label className="block text-zinc-500 font-sans text-[10px] uppercase font-bold mb-1.5">Genre</label>
                        <select 
                          value={vidzeeGenre} onChange={(e) => setVidzeeGenre(e.target.value)}
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                        >
                          <option value="sci-fi">Sci-Fi Cosmic</option>
                          <option value="corporate">Corporate Noir</option>
                          <option value="thriller">Geofenced Thriller</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-zinc-500 font-sans text-[10px] uppercase font-bold mb-1.5">Mood Accent</label>
                        <select 
                          value={vidzeeMood} onChange={(e) => setVidzeeMood(e.target.value)}
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                        >
                          <option value="mysterious">Mysterious</option>
                          <option value="action">Action Packed</option>
                          <option value="corporate">Professional</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-zinc-500 font-sans text-[10px] uppercase font-bold mb-1.5">Protagonist Name</label>
                        <input 
                          type="text" 
                          value={vidzeeHero} onChange={(e) => setVidzeeHero(e.target.value)}
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-brand-purple/40"
                          placeholder="e.g. Nova Core"
                        />
                      </div>
                    </div>

                    <button 
                      onClick={triggerVidzeeCompilation}
                      className="w-full bg-white hover:bg-zinc-200 text-black py-2.5 rounded-lg text-xs font-semibold cursor-pointer select-none transition-colors mb-4"
                    >
                      Orchestrate Scene Script
                    </button>

                    {/* Generated Outputs list */}
                    <div className="flex-1 bg-zinc-950 border border-white/5 rounded-xl p-4 overflow-y-auto text-xs font-sans space-y-4 max-h-40">
                      {generatedScript.length === 0 ? (
                        <p className="text-zinc-650 italic text-center text-zinc-500 mt-4">Select parameters and click "Orchestrate" to reveal generated sequence storyboard.</p>
                      ) : (
                        generatedScript.map((sc, i) => (
                          <div key={i} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                            <span className="font-mono text-[9px] text-brand-purple font-bold block mb-1">
                              {sc.scene}
                            </span>
                            <p className="text-zinc-200 italic mb-1.5">
                              {sc.dialogue}
                            </p>
                            <p className="text-[11px] text-zinc-550 text-zinc-400">
                              <strong className="text-zinc-500 font-sans text-[9px] uppercase tracking-wider">Action: </strong> {sc.action}
                            </p>
                          </div>
                        ))
                      )}
                    </div>

                  </div>
                )}

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
