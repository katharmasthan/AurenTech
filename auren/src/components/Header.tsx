/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Terminal, Menu, X, ArrowRight } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenConsultation: () => void;
}

export default function Header({ activeSection, onNavigate, onOpenConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Our Services' },
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'playground', label: 'Agency Architect' },
    { id: 'contact', label: 'Get in Touch' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-6">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex cursor-pointer items-center gap-3 transition-all duration-300 hover:scale-[1.02]"
          id="brand-logo"
        >
          {/* Elite dynamic geometric hybrid logo */}
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-purple via-brand-magenta to-brand-cyan shadow-[0_0_24px_rgba(139,92,246,0.35)] overflow-hidden group">
            {/* Spinning inner orbit ornament */}
            <div className="absolute inset-0.5 rounded-[10px] bg-black group-hover:rotate-180 transition-transform duration-700 ease-in-out flex items-center justify-center">
              <div className="h-6 w-6 rounded-full border border-dashed border-brand-cyan/40 animate-spin-slow flex items-center justify-center">
                <Sparkles className="h-3 w-3 text-brand-purple" />
              </div>
            </div>
            {/* Core glowing dot */}
            <div className="absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-black tracking-tight text-white leading-none">
              auren<span className="text-brand-cyan font-black">.tech</span>
            </span>
            <span className="font-mono text-[8px] tracking-widest text-zinc-500 uppercase font-bold mt-0.5">
              Cognitive Engineering
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-sans text-sm font-medium transition-all duration-300 relative py-2 cursor-pointer ${
                activeSection === item.id 
                  ? 'text-white' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="group flex items-center gap-2 rounded-xl bg-zinc-900 border border-white/10 hover:border-brand-purple/40 px-5 py-2.5 font-sans text-xs font-semibold text-white cursor-pointer transition-all hover:bg-zinc-800"
            id="header-cta"
          >
            <Sparkles className="h-4.5 w-4.5 text-brand-purple group-hover:text-brand-cyan transition-colors" />
            <span>Generate Brief</span>
            <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-zinc-400" />
          </button>
        </div>

        {/* Mobile Navigation Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden text-zinc-400 hover:text-white transition-colors"
          aria-label="Toggle menu"
          id="mobile-menu-trigger"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-white/5 px-6 pb-8 pt-4 flex flex-col gap-5 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left font-display text-lg font-semibold py-1 transition-colors ${
                activeSection === item.id ? 'text-brand-purple' : 'text-zinc-300'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              onOpenConsultation();
              setMobileMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan px-5 py-3.5 font-display font-bold text-white shadow-lg shadow-brand-purple/20 cursor-pointer"
          >
            <Sparkles className="h-4.5 w-4.5 text-white" />
            <span>Generate Free Roadmap</span>
          </button>
        </div>
      )}
    </header>
  );
}
