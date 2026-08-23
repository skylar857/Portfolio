"use client";

import React, { useState } from "react";
import MatrixBackground from "./MatrixBackground";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, Terminal as TerminalIcon, Cpu, 
  Award, Briefcase, Lock, Mail, Phone, FileText, 
  CheckCircle2, AlertTriangle, Play, RefreshCw, X, GraduationCap, Globe
} from "lucide-react";

export default function UltimatePortfolio() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [viewerName, setViewerName] = useState("");
  const [viewerOrg, setViewerOrg] = useState("");
  
  const [activeTab, setActiveTab] = useState<"console" | "experience" | "skills" | "milestones" | "goals">("console");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SYS_SECURE v4.2 Kernel Initialized...",
    "Type 'help' for available commands or use the navigation header above."
  ]);
  const [audioEnabled, setAudioEnabled] = useState(false);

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
    } catch (e) {}
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    const cmd = terminalInput.trim().toLowerCase();
    let response = `> ${terminalInput}`;
    
    if (cmd === "help") {
      response = "Available commands: [help, projects, resume, audit, clear, contact, goals]";
    } else if (cmd === "projects") {
      response = "Projects: AI Prompt Injection Firewall, SetGhost Studio, IntelliPCB, Apex Trading Agent.";
    } else if (cmd === "resume") {
      response = "Anirudh V. - B.E. VLSI Design @ CIT (CGPA: 7.53). AppSec & AI Engineer[cite: 1].";
    } else if (cmd === "goals") {
      response = "Target: M.Sc./M.Tech in Cybersecurity in Germany (Saarland University or TU Munich).";
    } else if (cmd === "audit") {
      response = "SECURITY AUDIT: OWASP LLM01 Prompt Injection Firewall ACTIVE. 0 Vulnerabilities detected.";
    } else if (cmd === "clear") {
      setTerminalLogs(["SYS_SECURE v4.2 Kernel Initialized..."]);
      setTerminalInput("");
      return;
    } else if (cmd === "contact") {
      response = "Email: anirudhv.vlsi2024@citchennai.net | Phone: +91 6374526227[cite: 1]";
    } else {
      response = `Command not recognized: '${terminalInput}'. Type 'help' for options.`;
    }

    setTerminalLogs(prev => [...prev, `> ${terminalInput}`, response]);
    setTerminalInput("");
  };

  return (
    <main className="relative min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-[#d4af37] selection:text-black overflow-x-hidden">
      <MatrixBackground />

      {/* AUDIO TOGGLE BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => { setAudioEnabled(!audioEnabled); playClickSound(); }}
          className="px-4 py-2 rounded-full bg-gray-900/90 border border-[#d4af37]/40 text-[#d4af37] text-xs font-mono shadow-xl backdrop-blur-md hover:bg-gray-800 transition-all flex items-center gap-2"
        >
          <span className={`h-2 w-2 rounded-full ${audioEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
          AUDIO: {audioEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* SECURE LOGIN GATE */}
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

      <div className={`${!isAuthenticated ? 'filter blur-sm pointer-events-none' : ''} transition-all duration-700`}>
        
        {/* TOP STATUS & NAVIGATION HEADER */}
        <header className="relative z-10 max-w-7xl mx-auto px-6 py-4 flex flex-wrap justify-between items-center border-b border-[#d4af37]/20 backdrop-blur-md gap-4">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-[#d4af37] animate-pulse shadow-[0_0_12px_#d4af37]" />
            <span className="text-xs font-mono text-[#d4af37] tracking-widest">[VIEWER: {viewerName || "AUTHORIZED"} @ {viewerOrg || "GENERAL"}]</span>
          </div>

          {/* TAB NAVIGATION RIG */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button 
              onClick={() => { playClickSound(); setActiveTab("console"); }}
              className={`px-3 py-1.5 rounded transition-all ${activeTab === 'console' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}
            >
              CONSOLE
            </button>
            <button 
              onClick={() => { playClickSound(); setActiveTab("experience"); }}
              className={`px-3 py-1.5 rounded transition-all ${activeTab === 'experience' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}
            >
              EXPERIENCE
            </button>
            <button 
              onClick={() => { playClickSound(); setActiveTab("skills"); }}
              className={`px-3 py-1.5 rounded transition-all ${activeTab === 'skills' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}
            >
              SKILLS MATRIX
            </button>
            <button 
              onClick={() => { playClickSound(); setActiveTab("milestones"); }}
              className={`px-3 py-1.5 rounded transition-all ${activeTab === 'milestones' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}
            >
              CERTIFICATIONS & MILESTONES
            </button>
            <button 
              onClick={() => { playClickSound(); setActiveTab("goals"); }}
              className={`px-3 py-1.5 rounded transition-all ${activeTab === 'goals' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}
            >
              ACADEMIC GOALS (GERMANY)
            </button>
          </div>
        </header>

        {/* PROFILE BANNER */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-6 border-b border-gray-800/60">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono mb-3">
                CYBERSECURITY & APPSEC ENTHUSIAST[cite: 1]
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">S. Varun Vaibhav</h1>
              <p className="text-sm font-mono text-gray-400 mt-1">
                2nd/3rd-Year B.Tech Electronics Engineering (VLSI Design) — Chennai Institute of Technology | CGPA: 7.53[cite: 1]
              </p>
            </div>
            
            {/* RESUME DOWNLOAD BUTTON */}
            <div className="flex items-center gap-3">
              <a 
                href="/Anirudh_V_Resume.pdf" 
                download="Anirudh_V_Resume.pdf"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold font-mono text-xs transition-all shadow-lg shadow-[#d4af37]/20"
              >
                <FileText className="w-4 h-4" /> DOWNLOAD OFFICIAL RESUME PDF
              </a>
            </div>
          </div>
        </section>

        {/* TAB 1: CONSOLE & PROJECTS */}
        {activeTab === "console" && (
          <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 space-y-12">
            <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 backdrop-blur-md">
              <div className="flex items-center gap-2 text-[#d4af37] text-xs font-mono mb-3">
                <TerminalIcon className="w-4 h-4" /> INTERACTIVE DESK TERMINAL
              </div>
              <div className="bg-gray-950 p-4 rounded-lg h-44 overflow-y-auto text-xs text-green-400 space-y-2 border border-gray-800 font-mono">
                {terminalLogs.map((log, idx) => (
                  <div key={idx}>{log}</div>
                ))}
              </div>
              <form onSubmit={handleTerminalSubmit} className="flex gap-2 mt-3">
                <input 
                  type="text" 
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="Type command ('help', 'projects', 'resume', 'goals')..."
                  className="flex-1 px-4 py-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white text-xs font-mono focus:border-[#d4af37] focus:outline-none"
                />
                <button type="submit" className="px-5 py-2.5 rounded-lg bg-[#d4af37] text-black font-bold text-xs font-mono">Execute</button>
              </form>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white font-serif flex items-center gap-3">
                <Cpu className="w-5 h-5 text-[#d4af37]" /> Mission-Critical Engineering Projects
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-7 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all backdrop-blur-md">
                  <div className="text-[#d4af37] font-mono text-xs mb-2">SECURITY ENGINEERING // OWASP LLM01[cite: 1]</div>
                  <h3 className="text-xl font-bold text-white mb-2">AI Prompt Injection Firewall</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    Two-layer defense pipeline intercepting adversarial payloads. Layer 1 uses regex heuristics; Layer 2 uses a semantic LLM guardrail[cite: 1].
                  </p>
                  <span className="px-2.5 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python / Gemini API / AppSec[cite: 1]</span>
                </div>

                <div className="p-7 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all backdrop-blur-md">
                  <div className="text-[#d4af37] font-mono text-xs mb-2">GOOGLE CLOUD HACKATHON // MULTI-AGENT[cite: 1]</div>
                  <h3 className="text-xl font-bold text-white mb-2">SetGhost - Multi-Agent Studio</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    Autonomous AI Line Producer with Vision Supervisor agent (Gemini 2.5 Flash) detecting continuity, prop, and lighting mismatches across takes[cite: 1].
                  </p>
                  <span className="px-2.5 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python / A2A Protocols[cite: 1]</span>
                </div>

                <div className="p-7 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all backdrop-blur-md">
                  <div className="text-[#d4af37] font-mono text-xs mb-2">COMPUTER VISION // MANUFACTURING[cite: 1]</div>
                  <h3 className="text-xl font-bold text-white mb-2">IntelliPCB Defect Inspection</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    Golden-reference computer vision pipeline comparing test PCBs against reference images to automatically identify defects and generate PDF reports[cite: 1].
                  </p>
                  <span className="px-2.5 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">OpenCV / Python / ReportLab[cite: 1]</span>
                </div>

                <div className="p-7 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all backdrop-blur-md">
                  <div className="text-[#d4af37] font-mono text-xs mb-2">ALGORITHMIC TRADING // APEX[cite: 1]</div>
                  <h3 className="text-xl font-bold text-white mb-2">Autonomous Quant Trading Agent</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    Fully autonomous, mathematically driven trading agent built using only Python's standard library to eliminate third-party latency and dependency drift[cite: 1].
                  </p>
                  <span className="px-2.5 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python Standard Library[cite: 1]</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: EXPERIENCE & INTERNSHIPS */}
        {activeTab === "experience" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <h2 className="text-3xl font-bold text-white font-serif flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-[#d4af37]" /> Professional Experience & Internships
            </h2>
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 backdrop-blur-md space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white">Intern @ QuantAlcon Semiconductor Systems</h3>
                  <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10 border border-[#d4af37]/30">Apr - Jun 2026[cite: 1]</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Worked hands-on with embedded systems and IoT technologies, collaborating on projects that improved system functionality and performance through applied engineering solutions[cite: 1].
                </p>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 backdrop-blur-md space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white">Intern @ NSIC, Guindy</h3>
                  <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10 border border-[#d4af37]/30">May - Jun 2025[cite: 1]</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Completed a one-month internship in VLSI design and embedded systems, gaining exposure to circuit-level system design and electronic design automation (EDA) tooling[cite: 1].
                </p>
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: SKILLS MATRIX WITH PROFICIENCY BARS */}
        {activeTab === "skills" && (
          <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 space-y-8">
            <h2 className="text-3xl font-bold text-white font-serif flex items-center gap-3">
              <Cpu className="w-6 h-6 text-[#d4af37]" /> Technical Skills Matrix & Proficiency
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 space-y-4">
                <h3 className="text-sm font-mono text-[#d4af37] tracking-wider">SECURITY & APPSEC</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>DevSecOps</span><span className="text-[#d4af37]">EXPERT</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[90%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Prompt Injection Defense (OWASP LLM01)</span><span className="text-[#d4af37]">SPECIALIST</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[95%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>VAPT & Penetration Testing</span><span className="text-[#d4af37]">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[85%]" /></div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 space-y-4">
                <h3 className="text-sm font-mono text-[#d4af37] tracking-wider">PROGRAMMING & FRAMEWORKS</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Python</span><span className="text-[#d4af37]">EXPERT</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[95%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>C++</span><span className="text-[#d4af37]">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[85%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Streamlit & OpenCV</span><span className="text-[#d4af37]">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[90%]" /></div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 space-y-4">
                <h3 className="text-sm font-mono text-[#d4af37] tracking-wider">AI, VISION & AGENTIC SYSTEMS</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Google Gemini API & Multi-Agent Systems</span><span className="text-[#d4af37]">EXPERT</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[95%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Computer Vision & Image Processing</span><span className="text-[#d4af37]">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[88%]" /></div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 space-y-4">
                <h3 className="text-sm font-mono text-[#d4af37] tracking-wider">HARDWARE & EDA</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>VLSI Circuit Design</span><span className="text-[#d4af37]">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[85%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Synopsys & Xilinx Vivado</span><span className="text-[#d4af37]">SPECIALIST</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[80%]" /></div>
                  </div>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* TAB 4: CERTIFICATIONS & MILESTONES */}
        {activeTab === "milestones" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <h2 className="text-3xl font-bold text-white font-serif flex items-center gap-3">
              <Award className="w-6 h-6 text-[#d4af37]" /> TryHackMe & Professional Certifications
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">TryHackMe - Security Engineer Learning Path[cite: 1]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">64 Hours of Hands-on Security Engineering Labs</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Jan 2026[cite: 1]</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">TryHackMe - DevSecOps Learning Path[cite: 1]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">26 Hours 45 Minutes of CI/CD & Pipeline Security</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Jan 2026[cite: 1]</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">TryHackMe Introduction to Networks[cite: 1]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">Network Fundamentals & Packet Analysis</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Verified[cite: 1]</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">HackerRank - Python Certification[cite: 1]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">Advanced Algorithmic Problem Solving</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Verified[cite: 1]</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">Goethe-Zertifikat A1: Start Deutsch 1[cite: 1]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">German Language Proficiency for Academic Mobility</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Jun 2025[cite: 1]</span>
              </div>
            </div>
          </section>
        )}

        {/* TAB 5: ACADEMIC GOALS (GERMANY) */}
        {activeTab === "goals" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-[#070b19] border border-[#d4af37]/50 backdrop-blur-md shadow-2xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37]">
                <Globe className="w-4 h-4" /> INTERNATIONAL ACADEMIC TRAJECTORY // GERMANY
              </div>

              <h2 className="text-3xl font-bold text-white font-serif">M.Sc. / M.Tech in Cybersecurity Target</h2>

              <p className="text-gray-300 text-base leading-relaxed">
                As an electronics and VLSI engineering student bridging hardware security with application-layer defense, my primary long-term academic objective is to pursue an advanced **M.Sc. or M.Tech in Cybersecurity** in Germany.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="p-6 rounded-xl bg-gray-950/80 border border-gray-800 space-y-2">
                  <div className="text-[#d4af37] text-xs font-mono">PRIMARY TARGET INSTITUTION</div>
                  <h3 className="text-xl font-bold text-white">Saarland University</h3>
                  <p className="text-gray-400 text-sm">Renowned globally for computer science and cybersecurity research (CISPA Helmholtz Center).</p>
                </div>

                <div className="p-6 rounded-xl bg-gray-950/80 border border-gray-800 space-y-2">
                  <div className="text-[#d4af37] text-xs font-mono">SECONDARY TARGET INSTITUTION</div>
                  <h3 className="text-xl font-bold text-white">Technical University of Munich (TUM)</h3>
                  <p className="text-gray-400 text-sm">World-class engineering ecosystem focusing on applied cryptography, systems security, and resilience.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-800 flex items-center gap-4 text-xs font-mono text-gray-400">
                <span>STATUS: ACTIVE PREPARATION</span>
                <span>•</span>
                <span>GERMAN PROFICIENCY: GOETHE A1 CERTIFIED (EXPANDING TO B1/B2)[cite: 1]</span>
              </div>
            </div>
          </section>
        )}

      </div>
    </main>
  );
}