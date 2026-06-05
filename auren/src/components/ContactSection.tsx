/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Send, 
  CheckCircle, 
  Sparkles, 
  FolderSync, 
  Info, 
  ClipboardCopy, 
  Mail, 
  Loader2, 
  AlertCircle, 
  LogOut,
  MailCheck,
  MessageCircle,
  ArrowUpRight
} from 'lucide-react';
import { clientInquiry } from '../types';
import { 
  initAuth, 
  googleSignIn, 
  logout, 
  sendGmail 
} from '../lib/firebase';
import { User as FirebaseUser } from 'firebase/auth';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState<'budget-sm' | 'budget-md' | 'budget-lg' | 'budget-xl'>('budget-md');
  const [brief, setBrief] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['ui-ux']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<clientInquiry | null>(null);

  // Google OAuth Session States
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [authAccessToken, setAuthAccessToken] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [emailSendingState, setEmailSendingState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [emailSendingError, setEmailSendingError] = useState<string | null>(null);
  const [gmailSentStatus, setGmailSentStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Sync state with global auth state
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setAuthUser(user);
        setAuthAccessToken(token);
        if (user.displayName && !name) setName(user.displayName);
        if (user.email && !email) setEmail(user.email);
      },
      () => {
        setAuthUser(null);
        setAuthAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleAuthConnect = async () => {
    const fakeEvent = { preventDefault: () => {} };
    await handleFormSubmit(fakeEvent as any);
  };

  const handleGoogleAuthDisconnect = async () => {
    setIsAuthLoading(true);
    try {
      await logout();
      setAuthUser(null);
      setAuthAccessToken(null);
    } catch (err) {
      console.error("Signout failed:", err);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const scopeOptions = [
    { id: 'ui-ux', label: 'UI/UX Design' },
    { id: 'website-design', label: 'Website Design' },
    { id: 'web-dev', label: 'Web Development' },
    { id: 'ai-dev', label: 'AI Development' },
    { id: 'ai-agents', label: 'AI Agents' },
    { id: 'healthcare-apps', label: 'Healthcare Apps' }
  ];

  const handleScopeToggle = (id: string) => {
    if (selectedScopes.includes(id)) {
      setSelectedScopes(prev => prev.filter(s => s !== id));
    } else {
      setSelectedScopes(prev => [...prev, id]);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setEmailSendingError(null);
    setGmailSentStatus('idle');

    const generatedId = 'INQ-' + Math.random().toString(36).substr(2, 7).toUpperCase();
    const targetInbox = 'kadhar6069@gmail.com';
    const mailSubject = `[auren.tech] Project Blueprint Briefing - ${company || 'Inquiry'}`;
    const mailBody = `Hello Auren Tech,

An elite client has submitted an inquiry briefing on Auren.tech!

-----------------------------
Reference ID: ${generatedId}
Client Name: ${name}
Client Email: ${email}
Company Name: ${company || 'Self Employed'}
Budget Tier: ${budget}
Services Selected: ${selectedScopes.join(', ')}

Project Brief:
${brief}

Submitted on: ${new Date().toLocaleString()}
-----------------------------

Best regards,
auren.tech Routing Terminal`;

    const inq: clientInquiry = {
      id: generatedId,
      name,
      email,
      company: company || 'Self Employed',
      budget,
      servicesSelected: selectedScopes,
      brief,
      submittedAt: new Date().toLocaleString(),
      status: 'In Review'
    };

    try {
      if (authUser?.email && authAccessToken) {
        // Securely dispatch via user's linked Gmail API - 100% reliable bypass of activation checks
        await sendGmail({
          accessToken: authAccessToken,
          to: targetInbox,
          subject: mailSubject,
          body: mailBody,
          replyTo: email,
          senderName: name,
          fromEmail: authUser.email
        });
        setGmailSentStatus('success');
      } else {
        // Fallback to server side FormSubmit
        const res = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            subject: mailSubject,
            body: mailBody,
            service: selectedScopes.join(', '),
            type: 'Project Briefing Form'
          })
        });

        if (!res.ok) {
          throw new Error('Our mail node was busy. Please try transmitting again.');
        }
        setGmailSentStatus('idle');
      }

      // Save to local storage for user history reference
      const historicalStr = localStorage.getItem('aurentech_inquiries') || '[]';
      let historical: clientInquiry[] = [];
      try {
        historical = JSON.parse(historicalStr);
      } catch (err) {
        console.error('Error reading queries', err);
      }
      historical.unshift(inq);
      localStorage.setItem('aurentech_inquiries', JSON.stringify(historical));
      window.dispatchEvent(new Event('storage'));

      // Backdrop copying support
      try {
        const fullClipboardContent = `To: ${targetInbox}\nSubject: ${mailSubject}\n\n${mailBody}`;
        navigator.clipboard.writeText(fullClipboardContent);
      } catch (err) {
        console.warn("Clipboard failed", err);
      }

      setGmailSentStatus('success');
      setSubmittedInquiry(inq);
    } catch (err: any) {
      console.error("Direct send failed:", err);
      setEmailSendingError(err?.message || "Failed to submit brief directly. Please check connection and retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName(authUser?.displayName || '');
    setEmail(authUser?.email || '');
    setCompany('');
    setBrief('');
    setSelectedScopes(['ui-ux']);
    setSubmittedInquiry(null);
    setGmailSentStatus('idle');
    setEmailSendingState('idle');
  };

  const copyCredHash = () => {
    if (!submittedInquiry) return;
    navigator.clipboard.writeText(submittedInquiry.id);
  };

  return (
    <section id="contact" className="bg-zinc-950 py-24 border-b border-white/5 relative overflow-hidden">
      
      {/* Dynamic ambient highlight halos to make the contact desk extremely bright & prominent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-cyan/15 rounded-full blur-[140px] pointer-events-none opacity-50" />
      <div className="absolute top-1/3 left-2/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[120px] pointer-events-none opacity-40 animate-pulse" />

      {/* Decorative clean geometry tick lines */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/25 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-10 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left info column (5 cols) */}
          <div className="lg:col-span-5 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-magenta/20 bg-brand-magenta/5 px-4 py-1.5 font-mono text-xs font-semibold text-brand-magenta mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Contact Desk</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-white mb-6 leading-none">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-cyan uppercase tracking-widest font-mono text-[9px] block mb-4 font-bold">
                Immediate Collaboration Desk
              </span>
              Let's Build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple animate-pulse">
                Something Beautiful
              </span>
            </h2>

            <p className="font-sans text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
              We turn bold strategies into powerful digital realities. Schedule an architecture review with our staff engineers to analyze systems viability and launch speed.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start bg-zinc-900/30 border border-white/5 p-4.5 rounded-xl">
                <Info className="h-5 w-5 text-brand-cyan shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-1.5">Lead Architect Reviews</h4>
                  <p className="font-sans text-xs text-zinc-400 leading-normal">
                    Initial blueprint configurations compiled via our Interactive Agency Applet are direct sources for client onboarding briefings.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-zinc-900/30 border border-white/5 p-4.5 rounded-xl">
                <FolderSync className="h-5 w-5 text-brand-purple shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-1.5">Uptime & Delivery SLA</h4>
                  <p className="font-sans text-xs text-zinc-400 leading-normal">
                    All agency web applications operate inside isolated secure sandboxes, adhering strictly to global response score benchmarks.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-emerald-950/20 border border-emerald-500/15 p-4.5 rounded-xl">
                <MessageCircle className="h-5 w-5 text-emerald-450 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
                <div className="flex flex-col items-start">
                  <h4 className="font-display font-bold text-sm text-white mb-1.5 flex items-center gap-1.5">
                    <span>Direct WhatsApp line</span>
                    <span className="text-[8px] tracking-wider uppercase bg-emerald-500/20 text-emerald-400 font-mono px-1.5 py-0.5 rounded font-black">Fast response</span>
                  </h4>
                  <p className="font-sans text-xs text-zinc-400 leading-normal mb-3 text-left">
                    Prefer direct messaging? Skip the form entirely and text our Lead Developer directly on WhatsApp for prompt project boarding support.
                  </p>
                  <a
                    href="https://wa.me/916383329064?text=Hello%20Auren.tech%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20a%20project%21"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-black px-3.5 py-2 text-xs font-black select-none pointer-events-auto cursor-pointer font-sans transition-all"
                  >
                    <span>CHAT INSTANTLY ON WHATSAPP</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-black" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Input Client Form Panel (7 cols) */}
          <div className="lg:col-span-12 lg:col-start-6 lg:max-w-2xl bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.18)] relative text-zinc-900">
            
            {!submittedInquiry ? (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                <h3 className="font-display font-black text-zinc-900 text-2xl tracking-tight">
                  Initiate Client Briefing
                </h3>

                {/* Scope selection list Grid */}
                <div>
                  <span className="block font-sans text-xs font-bold text-zinc-500 uppercase tracking-wide mb-3">
                    Target services needed
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {scopeOptions.map((opt) => {
                      const contains = selectedScopes.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleScopeToggle(opt.id)}
                          className={`rounded-lg py-2 px-3.5 border text-xs font-bold cursor-pointer select-none transition-all ${
                            contains
                              ? 'bg-brand-purple text-white border-brand-purple shadow-md'
                              : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:bg-zinc-200 hover:border-zinc-300'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Core fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-700 font-sans text-xs font-bold mb-2 uppercase tracking-wide">Full Name</label>
                    <input 
                      type="text"
                      value={name} onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-3.5 px-4 text-xs font-sans text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-purple/60 focus:bg-white focus:ring-1 focus:ring-brand-purple/20 transition-all"
                      placeholder="e.g. Alex"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-700 font-sans text-xs font-bold mb-2 uppercase tracking-wide">Email Address</label>
                    <input 
                      type="email"
                      value={email} onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-3.5 px-4 text-xs font-sans text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-purple/60 focus:bg-white focus:ring-1 focus:ring-brand-purple/20 transition-all"
                      placeholder="e.g. contact@yourdomain.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-700 font-sans text-xs font-bold mb-2 uppercase tracking-wide">Corporate / Project Title</label>
                    <input 
                      type="text"
                      value={company} onChange={(e) => setCompany(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-3.5 px-4 text-xs font-sans text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-purple/60 focus:bg-white focus:ring-1 focus:ring-brand-purple/20 transition-all"
                      placeholder="e.g. Acme Labs"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-700 font-sans text-xs font-bold mb-2 uppercase tracking-wide">Core Budget tier</label>
                    <select 
                      value={budget} 
                      onChange={(e) => setBudget(e.target.value as any)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-3.5 px-4 text-xs font-sans text-zinc-800 focus:outline-none focus:border-brand-purple/60 focus:bg-white focus:ring-1 focus:ring-brand-purple/20 transition-all cursor-pointer"
                    >
                      <option value="budget-sm">Startup Scale (&lt; $10k)</option>
                      <option value="budget-md">Growth Scale ($10k - $50k)</option>
                      <option value="budget-lg">Enterprise Scope ($50k - $100k)</option>
                      <option value="budget-xl">Strategic Retainer ($100k+)</option>
                    </select>
                  </div>
                </div>

                {/* Scope inputs */}
                <div>
                  <label className="block text-zinc-700 font-sans text-xs font-bold mb-2 uppercase tracking-wide">Project Objectives & Brief</label>
                  <textarea 
                    value={brief} onChange={(e) => setBrief(e.target.value)}
                    required
                    className="w-full h-28 bg-zinc-50 border border-zinc-200 rounded-xl py-3.5 px-4 text-xs font-sans text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-brand-purple/60 focus:bg-white focus:ring-1 focus:ring-brand-purple/20 leading-relaxed resize-none transition-all"
                    placeholder="Briefly state integration requirements, deadlines, database loads..."
                  />
                </div>

                {/* Google Workspace / Direct Gmail Dispatcher Option */}
                <div className="pt-2 pb-1 text-left">
                  {authUser ? (
                    <div className="flex items-center justify-between bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3 text-xs text-zinc-600">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Connected to dispatch via your Gmail: <strong className="text-zinc-900">{authUser.email}</strong></span>
                      </div>
                      <button
                        type="button"
                        onClick={handleGoogleAuthDisconnect}
                        className="text-[10px] uppercase font-mono text-zinc-500 hover:text-rose-600 underline font-bold cursor-pointer bg-transparent border-0"
                      >
                        Disconnect
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={async () => {
                        setIsAuthLoading(true);
                        try {
                          const result = await googleSignIn();
                          if (result) {
                            setAuthUser(result.user);
                            setAuthAccessToken(result.accessToken);
                            if (result.user.displayName) setName(result.user.displayName);
                            if (result.user.email) setEmail(result.user.email);
                          }
                        } catch (err) {
                          console.error("Contact Google auth sign-in error:", err);
                        } finally {
                          setIsAuthLoading(false);
                        }
                      }}
                      disabled={isAuthLoading}
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-zinc-150 text-zinc-700 hover:text-zinc-900 px-4 py-2 text-xs font-sans font-extrabold cursor-pointer select-none transition-all outline-none disabled:opacity-50"
                    >
                      {isAuthLoading ? (
                        <>
                          <Loader2 className="h-4.5 w-4.5 animate-spin text-zinc-700" />
                          <span>Authorizing direct secure router...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 text-brand-purple" />
                          <span>Enable Direct Gmail Dispatch (Recommended - Zero verification link needed)</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Direct Delivery Submission */}
                {emailSendingError && (
                  <div className="flex items-center gap-2 border border-rose-500/15 bg-rose-500/5 text-rose-600 p-3 rounded-xl text-xs text-left">
                    <AlertCircle className="h-4 w-4 shrink-0 animate-pulse text-rose-500" />
                    <span>{emailSendingError}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-brand-purple via-brand-magenta to-brand-cyan p-4 text-xs font-black text-white hover:scale-[1.01] transition-all cursor-pointer shadow-[0_10px_30px_rgba(139,92,246,0.25)] select-none active:scale-95 border-0 outline-none disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed"
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center justify-center gap-2 relative z-10">
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-white" />
                          <span>TRANSMITTING SECURE PROJECT BRIEFS...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 text-white" />
                          <span>COMPILE & DISPATCH PROJECT BRIEFING INSTANTLY</span>
                        </>
                      )}
                    </div>
                  </button>
                  <p className="text-[9px] text-zinc-500 text-center mt-2 font-mono uppercase tracking-wide">
                    Sends briefing blueprint dynamically to kadhar6069@gmail.com on click
                  </p>
                </div>

              </form>
            ) : (
              <div className="text-center py-6 animate-fade-in flex flex-col items-center justify-center">
                <div className="h-14 w-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 mb-5 animate-bounce">
                  <MailCheck className="h-8 w-8 text-emerald-600" />
                </div>
                
                <h3 className="font-display font-extrabold text-2xl text-zinc-900 tracking-tight mb-2">
                  Briefing Transmitted Securely!
                </h3>

                <p className="font-sans text-xs text-zinc-650 text-zinc-600 max-w-sm mb-6 leading-relaxed">
                  Thank you, <strong className="text-zinc-900">{name}</strong>. Your comprehensive blueprint brief has been transmitted directly from <strong className="text-zinc-900">{email}</strong> to <strong className="text-zinc-900">kadhar6069@gmail.com</strong>.
                </p>

                {/* Ticket Details summary */}
                <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-2xl w-full max-w-md text-left mb-6 font-sans">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-black">
                      Project Reference ID
                    </span>
                    <button 
                      onClick={copyCredHash}
                      className="font-mono text-[10px] text-brand-purple hover:underline cursor-pointer flex items-center gap-1 font-bold leading-none"
                    >
                      <ClipboardCopy className="h-3 w-3" />
                      <span>Copy ID</span>
                    </button>
                  </div>
                  <span className="font-mono font-bold text-xs text-brand-purple bg-brand-purple/10 border border-brand-purple/20 py-1.5 px-3.5 rounded block text-center mb-4">
                    {submittedInquiry.id}
                  </span>

                  <div className="space-y-2 text-xs text-zinc-700">
                    <div className="flex justify-between border-b border-zinc-200/60 pb-1.5">
                      <span className="text-zinc-500">Corporate scale:</span>
                      <span className="font-bold text-zinc-900">{submittedInquiry.company}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-200/60 pb-1.5">
                      <span className="text-zinc-500">Scheduled time:</span>
                      <span className="font-mono text-zinc-900 font-medium">{submittedInquiry.submittedAt}</span>
                    </div>
                    <div className="flex justify-between pb-0.5">
                      <span className="text-zinc-500">Target Receiver:</span>
                      <span className="font-mono text-zinc-900 font-bold bg-zinc-200/60 px-1.5 py-0.5 rounded">kadhar6069@gmail.com</span>
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-md space-y-3 mb-6">
                  {gmailSentStatus === 'success' ? (
                    <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-left text-xs text-emerald-800">
                      💡 <strong>Gmail Direct Dispatch Activated:</strong> Your briefing was sent natively through your connected Google Workspace Account. Bypasses all spam filters and external mail redirects. Auren Tech has been notified immediately!
                    </div>
                  ) : (
                    <>
                      <div className="p-3 bg-zinc-50 border border-emerald-500/10 rounded-xl text-left text-xs text-zinc-650">
                        💡 <strong>Direct Inbox Delivery Sent:</strong> Your inquiry briefing has been transmitted via our server-side secure relay endpoint.
                      </div>
                      <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl text-left text-xs text-amber-800">
                        ⚠️ <strong>First-Time Inbox Activation Required:</strong> FormSubmit requires a quick one-time activation. Please check your inbox (<strong>kadhar6069@gmail.com</strong>) or Spam folder for a verification email from <strong>FormSubmit</strong> and click <strong>"Activate"</strong> to confirm your endpoint and let mail flow in successfully!
                      </div>

                      {/* Fail-safe client-side pre-filled mail launcher */}
                      <div className="pt-1.5">
                        <a
                          href={`mailto:kadhar6069@gmail.com?subject=${encodeURIComponent(`[auren.tech] Project Blueprint Briefing - ${submittedInquiry.company}`)}&body=${encodeURIComponent(`Hello Auren Tech,\n\nAn elite client has submitted an inquiry briefing on Auren.tech!\n\n-----------------------------\nReference ID: ${submittedInquiry.id}\nClient Name: ${name}\nClient Email: ${email}\nCompany Name: ${submittedInquiry.company}\nBudget Tier: ${submittedInquiry.budget}\nServices Selected: ${submittedInquiry.servicesSelected.join(', ')}\n\nProject Brief:\n${brief}\n\nSubmitted on: ${submittedInquiry.submittedAt}\n-----------------------------\n\nBest regards,\nauren.tech Routing Terminal`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-transparent hover:bg-zinc-800 text-white px-4 py-2 text-center font-sans font-black text-xs cursor-pointer select-none transition-all outline-none"
                        >
                          <Mail className="h-4.5 w-4.5 text-white" />
                          <span>LAUNCH NATIVE MAIL CLIENT (100% DIRECT BACKUP)</span>
                        </a>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={resetForm}
                    className="font-sans text-xs font-bold text-zinc-500 hover:text-brand-purple cursor-pointer select-none border-b border-zinc-300 hover:border-brand-purple transition-all pb-0.5 leading-none"
                  >
                    Send another briefing
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
