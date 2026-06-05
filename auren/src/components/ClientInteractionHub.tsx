/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  MessageSquare, 
  MessageCircle,
  Send, 
  Sparkles, 
  Check, 
  Mail, 
  User, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  ClipboardCopy,
  LogOut,
  MailCheck,
  Cpu
} from 'lucide-react';
import { 
  initAuth, 
  googleSignIn, 
  logout, 
  sendGmail,
  getAccessToken 
} from '../lib/firebase';
import { User as FirebaseUser } from 'firebase/auth';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface ChatMessageBubbleProps {
  msg: Message;
}

const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({ msg }) => {
  return (
    <div className={`flex items-start gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
      <div className={`p-1.5 shrink-0 rounded transition-colors ${
        msg.role === 'user' 
          ? 'bg-brand-purple/25 text-brand-purple border border-brand-purple/15 rounded-br-none' 
          : 'bg-zinc-900/60 text-zinc-300 border border-white/5 rounded-bl-none'
      }`}>
        {msg.role === 'user' ? <User className="h-3 w-3" /> : <Sparkles className="h-3 w-3 text-brand-cyan" />}
      </div>
      <div className="space-y-1.5 w-full flex-1 min-w-0">
        <div className={`rounded-xl px-3 py-2 text-[10.5px] leading-relaxed break-words ${
          msg.role === 'user'
            ? 'bg-brand-purple/10 text-white'
            : 'bg-zinc-900 border border-white/5 text-zinc-300'
        }`}>
          <p className="whitespace-pre-line leading-normal">{msg.content}</p>
        </div>
      </div>
    </div>
  );
}

export default function ClientInteractionHub() {
  const [activeTab, setActiveTab] = useState<'meet' | 'chat'>('chat');

  // Google Auth & Access Token States
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [authAccessToken, setAuthAccessToken] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [emailSendingState, setEmailSendingState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [emailSendingError, setEmailSendingError] = useState<string | null>(null);

  // Sync auth state on mount
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setAuthUser(user);
        setAuthAccessToken(token);
        if (user.displayName && !clientName) setClientName(user.displayName);
        if (user.email && !clientEmail) setClientEmail(user.email);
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
    await handleBookingSubmit(fakeEvent as any);
  };

  const handleGoogleAuthDisconnect = async () => {
    setIsAuthLoading(true);
    try {
      await logout();
      setAuthUser(null);
      setAuthAccessToken(null);
    } catch (err) {
      console.error("Signout error:", err);
    } finally {
      setIsAuthLoading(false);
    }
  };

  // Booking Scheduler State
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [selectedService, setSelectedService] = useState('Web Development & AI Integrations');
  
  // Available dates (generating today and subsequent days dynamically)
  const generateDates = () => {
    const dates = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 4; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      // Skip Sundays for business bookings normally, but keep it robust
      dates.push({
        dayName: days[d.getDay()],
        dayNum: d.getDate(),
        month: months[d.getMonth()],
        fullString: `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`
      });
    }
    return dates;
  };

  const availableDates = generateDates();
  const [selectedDate, setSelectedDate] = useState(availableDates[0].fullString);
  const [selectedTime, setSelectedTime] = useState('11:00 AM EST');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const timeSlots = [
    '10:00 AM EST',
    '11:30 AM EST',
    '2:00 PM EST',
    '4:30 PM EST'
  ];

  const serviceOptions = [
    'UI/UX Design Systems',
    'Website Design & Branding',
    'Web Development',
    'AI Core & Fine-Tuning',
    'Autonomous AI Agents'
  ];

  // Chatbot State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I am Auren AI, your cognitive systems partner. Let's explore your technology requirements, custom engineering solutions, or help you draft an elite brief for our team. How can I help you today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const [generatedMailto, setGeneratedMailto] = useState('');
  const [copiedDetails, setCopiedDetails] = useState(false);

  // New seamless state representation for Gmail REST sending status
  const [gmailSentStatus, setGmailSentStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;

    setEmailSendingState('sending');
    setEmailSendingError(null);

    const emailSubject = `[Consultation Booking] ${clientName} - Auren.tech Session`;
    const emailBody = `Hello Auren Tech,

I would like to book an expert technology consultation session with you!

-----------------------------
Booking Details:
- Client Name: ${clientName}
- Client Email: ${clientEmail}
- Target Subject: ${selectedService}
- Requested Time: ${selectedDate} at ${selectedTime}
-----------------------------

Kindly review this slot and send over the Google Meet conference invite link.

Best regards,
${clientName}`;

    try {
      if (authUser?.email && authAccessToken) {
        // Direct secure Gmail routing (bypasses all third-party activation prompts!)
        await sendGmail({
          accessToken: authAccessToken,
          to: 'kadhar6069@gmail.com',
          subject: emailSubject,
          body: emailBody,
          replyTo: clientEmail,
          senderName: clientName,
          fromEmail: authUser.email
        });
        setGmailSentStatus('success');
      } else {
        const res = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: clientName,
            email: clientEmail,
            subject: emailSubject,
            body: emailBody,
            date: selectedDate,
            time: selectedTime,
            service: selectedService,
            type: 'Scheduler Form'
          })
        });

        if (!res.ok) {
          throw new Error('Our mail server could not complete the dispatch.');
        }
        setGmailSentStatus('idle');
      }

      // Safe backdrop clipboard copying
      try {
        const fullClipboardContent = `To: kadhar6069@gmail.com\nSubject: ${emailSubject}\n\n${emailBody}`;
        navigator.clipboard.writeText(fullClipboardContent);
      } catch (cErr) {
        console.warn("Silent copy backup failed", cErr);
      }

      setGmailSentStatus('success');
      setEmailSendingState('success');
      setBookingSuccess(true);
    } catch (err: any) {
      console.error("Direct booking Dispatch Error:", err);
      setEmailSendingState('error');
      setEmailSendingError(err?.message || "Failed to dispatch directly. Please check your connection.");
    }
  };

  const handleChatSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || isTyping) return;

    const userMsg = chatInput.trim();
    setChatInput('');
    setChatError(null);
    
    // Update local history
    const updatedHistory = [...messages, { role: 'user', content: userMsg } as Message];
    setMessages(updatedHistory);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(1) // skip initial greeting to keep systemInstruction clean or send all
        })
      });

      if (!response.ok) {
        throw new Error('Server responded with an error');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'model', content: data.text }]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setChatError('Communication delay. Our servers are indexing slots. Please try sending again.');
    } finally {
      setIsTyping(false);
    }
  };

  const triggerPreset = (presetText: string) => {
    setChatInput(presetText);
    setTimeout(() => {
      // Small deferred trigger for intuitive UX
      const inputForm = document.getElementById('ai-chat-form') as HTMLFormElement;
      if (inputForm) {
        inputForm.requestSubmit();
      }
    }, 100);
  };

  return (
    <div className="relative mx-auto w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-950/95 p-4.5 shadow-2xl backdrop-blur-md" id="client-interaction-hub">
      {/* Auren AI Header with Logo */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4.5" id="auren-ai-header">
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-purple via-brand-magenta to-brand-cyan shadow-[0_0_20px_rgba(139,92,246,0.25)]">
            <div className="absolute inset-0.5 rounded-[10px] bg-zinc-950 flex items-center justify-center">
              <Cpu className="h-4.5 w-4.5 text-brand-cyan animate-pulse" />
            </div>
            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-tr from-brand-purple/20 to-brand-cyan/20 blur-sm opacity-50 pointer-events-none" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display text-sm font-black tracking-tight text-white flex items-center gap-1">
              Auren AI
              <span className="inline-flex items-center rounded-full bg-brand-cyan/10 px-1.5 py-0.5 text-[8px] font-medium font-mono text-brand-cyan tracking-wider uppercase">
                Core
              </span>
            </span>
            <p className="font-mono text-[9px] tracking-wide text-zinc-500">
              Cognitive Core
            </p>
          </div>
        </div>

        {/* Instantly Chat on WhatsApp shortcut */}
        <a 
          href="https://wa.me/916383329064?text=Hello%20Auren.tech%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20consult%20on%20an%20AI%2Fweb%20project%21"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 py-1.5 px-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300 font-sans text-[10px] font-bold tracking-tight select-none transition-all cursor-pointer whitespace-nowrap"
          id="whatsapp-hub-link"
        >
          <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
          <span>WhatsApp Chat</span>
        </a>
      </div>

      <div className="flex flex-col h-[380px] text-left relative" id="chat-panel-view">
        {/* Message Thread Box */}
        <div 
          className="flex-1 overflow-y-auto space-y-3 mb-2.5 pr-1 scrollbar-thin max-h-[315px]"
          id="message-thread-container"
        >
          {messages.map((msg, idx) => (
            <ChatMessageBubble
              key={idx}
              msg={msg}
            />
          ))}
          
          {isTyping && (
            <div className="flex items-start gap-2 max-w-[80%] mr-auto" id="chat-typing-indicator">
              <div className="p-1.5 rounded bg-zinc-900/60 text-zinc-300 border border-white/5 rounded-bl-none">
                <Sparkles className="h-3 w-3 text-brand-cyan animate-pulse" />
              </div>
              <div className="bg-zinc-900 border border-white/5 rounded-xl px-3 py-2.5 flex items-center space-x-1.5">
                <span className="h-1.5 w-1.5 rounded bg-brand-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="h-1.5 w-1.5 rounded bg-brand-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="h-1.5 w-1.5 rounded bg-brand-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          {chatError && (
            <div className="flex items-center gap-1.5 border border-rose-500/10 bg-rose-500/5 text-rose-400 p-2 rounded-lg text-[9.5px] font-sans">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{chatError}</span>
            </div>
          )}
          
          <div ref={chatEndRef} />
        </div>

        {/* Chat Input form */}
        <form 
          id="ai-chat-form"
          onSubmit={handleChatSubmit}
          className="relative mt-auto flex items-center gap-1.5"
        >
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder={isTyping ? "Auren AI is reasoning..." : "Ask Auren AI..."}
            disabled={isTyping}
            className="w-full bg-black/40 border border-white/5 rounded-xl pl-3 pr-9 py-2.5 font-sans text-xs text-zinc-200 placeholder-zinc-500 outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/25 transition-all text-ellipsis"
          />
          <button
            type="submit"
            disabled={isTyping || !chatInput.trim()}
            className={`absolute right-1.5 p-1.5 rounded-lg select-none transition-all cursor-pointer ${
              chatInput.trim() && !isTyping
                ? 'text-brand-cyan hover:bg-brand-cyan/10'
                : 'text-zinc-650 text-zinc-600 cursor-not-allowed'
            }`}
            id="send-chat-button"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Prompt Suggestions helpers layout */}
        {messages.length === 1 && !isTyping && (
          <div className="absolute top-[80px] inset-x-0 grid grid-cols-2 gap-1.5 px-1 bg-zinc-950/95 py-3 rounded-xl border border-white/5" id="presets-panel">
            <div className="text-[8.5px] font-mono text-zinc-400 uppercase tracking-wider col-span-2 text-center pb-1">
              Suggested Consultations
            </div>
            <button
              onClick={() => triggerPreset("What AI agency services do you offer?")}
              className="flex flex-col text-left items-start p-2 rounded-lg border border-white/5 bg-zinc-900/40 text-zinc-300 hover:border-brand-cyan/30 text-[9.5px] font-sans hover:bg-black/30 transition-all cursor-pointer"
            >
              <span className="font-semibold text-white">Explore Services</span>
              <span className="text-[8px] text-zinc-500 leading-none mt-1">What we deploy</span>
            </button>
            <button
              onClick={() => triggerPreset("How do I submit a project brief to check out Auren.tech's capabilities?")}
              className="flex flex-col text-left items-start p-2 rounded-lg border border-white/5 bg-zinc-900/40 text-zinc-300 hover:border-brand-purple/30 text-[9.5px] font-sans hover:bg-black/30 transition-all cursor-pointer"
            >
              <span className="font-semibold text-white">Submit Briefing</span>
              <span className="text-[8px] text-zinc-500 leading-none mt-1">Interactive brief form</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
