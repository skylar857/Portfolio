"use client";

import React, { useState, useEffect, useRef } from "react";
import MatrixBackground from "./MatrixBackground";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, Terminal as TerminalIcon, Cpu, ArrowUpRight, 
  Award, Briefcase, Lock, Mail, Phone, Github, Linkedin, 
  FileText, CheckCircle2, AlertTriangle, Play, RefreshCw, X
} from "lucide-react";

export default function UltimatePortfolio() {
  // Authentication & Access State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [viewerName, setViewerName] = useState("");
  const [viewerOrg, setViewerOrg] = useState("");
  
  // Terminal & Modal States
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SYS_SECURE v4.2 Kernel Initialized...",
    "Type 'help' for available commands or click widgets below."
  ]);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Web Audio API click sound generator
  const playClickSound = () => {
    if (!audioEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
      // Audio context fallback
    }
  };

  // Terminal Command Handler
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    const cmd = terminalInput.trim().toLowerCase();
    let response = `> ${terminalInput}`;
    
    if (cmd === "help") {
      response = "Available commands: [help, projects, resume, audit, clear, contact, film]";
    } else if (cmd === "projects") {
      response = "Projects: AI Prompt Injection Firewall, SetGhost Studio, IntelliPCB, Apex Trading Agent.";
    } else if (cmd === "resume") {
      response = "Anirudh V. - B.E. VLSI Design @ CIT (CGPA: 7.53). AppSec & AI Engineer[cite: 1].";
    } else if (cmd === "audit") {
      response = "SECURITY AUDIT: OWASP LLM01 Prompt Injection Firewall ACTIVE. 0 Vulnerabilities detected.";
    } else if (cmd === "clear") {
      setTerminalLogs(["SYS_SECURE v4.2 Kernel Initialized..."]);
      setTerminalInput("");
      return;
    } else if (cmd === "contact") {
      response = "Email: anirudhv.vlsi2024@citchennai.net | Phone: +91 6374526227[cite: 1]";
    } else if (cmd === "film") {
      response = "DIRECTOR DOSSIER: Short film project 'Vidiyal' & cinematography reels.";
    } else {
      response = `Command not recognized: '${terminalInput}'. Type 'help' for options.`;
    }

    setTerminalLogs(prev => [...prev, `> ${terminalInput}`, response]);
    setTerminalInput("");
  };

  return (
    <main className="relative min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-[#d4af37] selection:text-black overflow-x-hidden">
      {/* 3D GPU Background */}
      <MatrixBackground />

      {/* AUDIO TOGGLE */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => { setAudioEnabled(!audioEnabled); playClickSound(); }}
          className="px-4 py-2 rounded-full bg-gray-900/90 border border-[#d4af37]/40 text-[#d4af37] text-xs font-mono shadow-xl backdrop-blur-md hover:bg-gray-800 transition-all flex items-center gap-2"
        >
          <span className={`h-2 w-2 rounded-full ${audioEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
          AUDIO: {audioEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* SECURE LOGIN GATE (If not authenticated) */}
      <AnimatePresence>
        {!isAuthenticated && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/90 backdrop-blur-xl px-4"
          >
            <div className="w-full max-w-md p-8 rounded-2xl bg-gray-900/80 border border-[#d4af37]/40 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] mb-4">
                <Lock className="w-4 h-4" /> SECURE GATEWAY // IDENTIFY YOURSELF
              </div>
              
              <h2 className="text-2xl font-bold font-serif text-white mb-6">Access Portfolio Matrix</h2>
              
              <form onSubmit={(e) => { e.preventDefault(); playClickSound(); if(viewerName) setIsAuthenticated(true); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">VISITOR NAME</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Recruiter / Engineering Lead"
                    value={viewerName}
                    onChange={(e) => setViewerName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-gray-950 border border-gray-800 text-white focus:border-[#d4af37] focus:outline-none text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">ORGANIZATION / INSTITUTION</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Tech Corp / University"
                    value={viewerOrg}
                    onChange={(e) => setViewerOrg(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-gray-950 border border-gray-800 text-white focus:border-[#d4af37] focus:outline-none text-sm font-mono"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold font-mono tracking-wider transition-all shadow-lg shadow-[#d4af37]/20 text-sm mt-2"
                >
                  INITIALIZE SESSION &gt;&gt;
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN PORTFOLIO CONTENT */}
      <div className={`${!isAuthenticated ? 'filter blur-sm pointer-events-none' : ''} transition-all duration-700`}>
        
        {/* TOP HUD HEADER */}
        <header className="relative z-10 max-w-6xl mx-auto px-6 py-6 flex flex-wrap justify-between items-center border-b border-[#d4af37]/20 backdrop-blur-md gap-4">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-[#d4af37] animate-pulse shadow-[0_0_12px_#d4af37]" />
            <span className="text-xs font-mono text-[#d4af37] tracking-widest">[SESSION: {viewerName || "AUTHORIZED_USER"} // CHENNAI, IN]</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
            <a href="mailto:anirudhv.vlsi2024@citchennai.net" className="hover:text-[#d4af37] transition-colors flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> Email</a>
            <span>|</span>
            <a href="https://www.linkedin.com/in/anirudh-v-4b835b289/" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors flex items-center gap-1"><Linkedin className="w-3.5 h-3.5" /> LinkedIn</a>
            <span>|</span>
            <a href="https://github.com/skylar857" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors flex items-center gap-1"><Github className="w-3.5 h-3.5" /> GitHub</a>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" /> Pre-Final Year VLSI & Security Engineering @ Chennai Institute of Technology[cite: 1]
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white uppercase font-serif">
              Anirudh <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa771c]">V.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed font-light">
              Cybersecurity & Application Security Enthusiast combining low-level VLSI hardware principles with production-grade AppSec defenses, OWASP LLM prompt-injection firewalls, and multi-agent AI systems[cite: 1].
            </p>

            {/* INTERACTIVE DESK WIDGET CONTROLS */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={() => { playClickSound(); setActiveModal("terminal"); }} className="px-5 py-2.5 rounded-lg bg-gray-900 border border-[#d4af37]/40 text-[#d4af37] text-xs font-mono hover:bg-gray-800 transition-all flex items-center gap-2">
                <TerminalIcon className="w-4 h-4" /> Open Desk Terminal
              </button>
              <button onClick={() => { playClickSound(); setActiveModal("experience"); }} className="px-5 py-2.5 rounded-lg bg-gray-900 border border-[#d4af37]/40 text-[#d4af37] text-xs font-mono hover:bg-gray-800 transition-all flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> View Experience & Internships
              </button>
              <button onClick={() => { playClickSound(); setActiveModal("certs"); }} className="px-5 py-2.5 rounded-lg bg-gray-900 border border-[#d4af37]/40 text-[#d4af37] text-xs font-mono hover:bg-gray-800 transition-all flex items-center gap-2">
                <Award className="w-4 h-4" /> TryHackMe & Certifications
              </button>
            </div>
          </motion.div>

          {/* FEATURED PROJECTS GRID */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mt-28 space-y-8">
            <div className="flex items-center justify-between border-b border-[#d4af37]/20 pb-4">
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3 font-serif">
                <Cpu className="w-5 h-5 text-[#d4af37]" /> Mission-Critical Engineering Projects
              </h2>
              <span className="text-xs font-mono text-[#d4af37]/85 tracking-widest">[PRODUCTION & HACKATHON]</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Project 1: LLM Firewall */}
              <div className="p-8 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all duration-300 group backdrop-blur-md shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/10 transition-all" />
                <div className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">SECURITY ENGINEERING // OWASP LLM01</div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors font-serif">AI Prompt Injection Firewall</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  Two-layer defense proxy intercepting payloads before reaching production LLMs. Layer 1 uses regex heuristics; Layer 2 uses a semantic guardrail to evaluate adversarial intent[cite: 1].
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python</span>
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Gemini API</span>
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">AppSec</span>
                </div>
              </div>

              {/* Project 2: SetGhost Studio */}
              <div className="p-8 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all duration-300 group backdrop-blur-md shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/10 transition-all" />
                <div className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">GOOGLE CLOUD HACKATHON // MULTI-AGENT</div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors font-serif">SetGhost - Multi-Agent Studio</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  Autonomous AI Line Producer powered by Google Gemini 2.5 Flash, multi-agent A2A protocols, and real-time continuity telemetry detecting prop and lighting mismatches[cite: 1].
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python</span>
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">A2A Protocols</span>
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Streamlit</span>
                </div>
              </div>

              {/* Project 3: IntelliPCB */}
              <div className="p-8 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all duration-300 group backdrop-blur-md shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/10 transition-all" />
                <div className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">COMPUTER VISION // MANUFACTURING</div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors font-serif">IntelliPCB Defect Inspection</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  Golden-reference computer vision pipeline comparing test PCBs against reference images to automatically identify defects and generate automated PDF reports[cite: 1].
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">OpenCV</span>
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python</span>
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">ReportLab</span>
                </div>
              </div>

              {/* Project 4: Apex Quantitative Trading Agent */}
              <div className="p-8 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all duration-300 group backdrop-blur-md shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/10 transition-all" />
                <div className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">ALGORITHMIC TRADING // APEX EDITION</div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors font-serif">Autonomous Quantitative Trading Agent</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  Fully autonomous, mathematically driven trading agent built using only Python's standard library for zero latency and dependency drift, optimizing for Calmar ratio[cite: 1].
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python Standard Library</span>
                  <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Risk Modeling</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      {/* INTERACTIVE DESK MODALS */}
      <AnimatePresence>
        {activeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 rounded-2xl bg-[#070b19] border border-[#d4af37]/50 shadow-2xl relative">
              <button 
                onClick={() => { playClickSound(); setActiveModal(null); }}
                className="absolute top-6 right-6 p-2 rounded-full bg-gray-900 text-gray-400 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* TERMINAL MODAL */}
              {activeModal === "terminal" && (
                <div className="space-y-4 font-mono">
                  <div className="flex items-center gap-2 text-[#d4af37] text-xs border-b border-gray-800 pb-3">
                    <TerminalIcon className="w-4 h-4" /> INTERACTIVE DESK TERMINAL
                  </div>
                  <div className="bg-gray-950 p-4 rounded-lg h-60 overflow-y-auto text-xs text-green-400 space-y-2 border border-gray-800">
                    {terminalLogs.map((log, idx) => (
                      <div key={idx}>{log}</div>
                    ))}
                  </div>
                  <form onSubmit={handleTerminalSubmit} className="flex gap-2">
                    <input 
                      type="text" 
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="Type command (e.g. 'help', 'resume', 'audit')..."
                      className="flex-1 px-4 py-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white text-xs font-mono focus:border-[#d4af37] focus:outline-none"
                    />
                    <button type="submit" className="px-5 py-2.5 rounded-lg bg-[#d4af37] text-black font-bold text-xs">Execute</button>
                  </form>
                </div>
              )}

              {/* EXPERIENCE & INTERNSHIPS MODAL */}
              {activeModal === "experience" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-[#d4af37] text-xs font-mono border-b border-gray-800 pb-3">
                    <Briefcase className="w-4 h-4" /> PROFESSIONAL EXPERIENCE & INTERNSHIPS
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-gray-900/60 border border-gray-800">
                      <div className="text-[#d4af37] text-xs font-mono">APR - JUN 2026[cite: 1]</div>
                      <h4 className="text-lg font-bold text-white">Intern @ QuantAlcon Semiconductor Systems</h4>
                      <p className="text-gray-300 text-sm mt-1">Worked hands-on with embedded systems and IoT technologies, collaborating on projects that improved system functionality and performance[cite: 1].</p>
                    </div>
                    <div className="p-4 rounded-lg bg-gray-900/60 border border-gray-800">
                      <div className="text-[#d4af37] text-xs font-mono">MAY - JUL 2025[cite: 1]</div>
                      <h4 className="text-lg font-bold text-white">Intern @ NSIC, Guindy</h4>
                      <p className="text-gray-300 text-sm mt-1">Completed a one-month internship in VLSI design and embedded systems, gaining exposure to circuit-level system design and electronic design automation (EDA) tooling[cite: 1].</p>
                    </div>
                  </div>
                </div>
              )}

              {/* CERTIFICATIONS MODAL */}
              {activeModal === "certs" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-[#d4af37] text-xs font-mono border-b border-gray-800 pb-3">
                    <Award className="w-4 h-4" /> TRYHACKME & PROFESSIONAL CERTIFICATIONS
                  </div>
                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div className="p-3 rounded bg-gray-900 border border-gray-800 flex items-center justify-between">
                      <span className="text-white font-medium">TryHackMe - Security Engineer Learning Path (64 hrs)[cite: 1]</span>
                      <span className="text-[#d4af37] font-mono text-xs">Jan 2026[cite: 1]</span>
                    </div>
                    <div className="p-3 rounded bg-gray-900 border border-gray-800 flex items-center justify-between">
                      <span className="text-white font-medium">TryHackMe - DevSecOps Learning Path (26h 45m)[cite: 1]</span>
                      <span className="text-[#d4af37] font-mono text-xs">Jan 2026[cite: 1]</span>
                    </div>
                    <div className="p-3 rounded bg-gray-900 border border-gray-800 flex items-center justify-between">
                      <span className="text-white font-medium">TryHackMe Introduction to Networks[cite: 1]</span>
                      <span className="text-[#d4af37] font-mono text-xs">Verified</span>
                    </div>
                    <div className="p-3 rounded bg-gray-900 border border-gray-800 flex items-center justify-between">
                      <span className="text-white font-medium">HackerRank - Python Certification[cite: 1]</span>
                      <span className="text-[#d4af37] font-mono text-xs">Verified</span>
                    </div>
                    <div className="p-3 rounded bg-gray-900 border border-gray-800 flex items-center justify-between">
                      <span className="text-white font-medium">Goethe-Zertifikat A1: German Language Proficiency[cite: 1]</span>
                      <span className="text-[#d4af37] font-mono text-xs">Jun 2025[cite: 1]</span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}