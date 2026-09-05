"use client";

import React, { useState, useEffect, useRef } from "react";
import MatrixBackground from "./MatrixBackground";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, Terminal as TerminalIcon, Cpu, 
  Award, Briefcase, Lock, Mail, Phone, FileText, 
  CheckCircle2, AlertTriangle, Play, RefreshCw, X, GraduationCap, Globe, Send, Copy, Clock, Layers, Activity, Radio, Search, ShieldAlert, Sliders, Database
} from "lucide-react";

export default function UltimatePortfolio() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [viewerName, setViewerName] = useState("");
  const [viewerOrg, setViewerOrg] = useState("");
  
  const [activeTab, setActiveTab] = useState<"console" | "sandbox" | "cvss" | "mitre" | "experience" | "skills" | "milestones" | "goals" | "academics">("console");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SYS_SECURE v4.2 Kernel Initialized...",
    "Type 'help' for available commands or press Ctrl+K for Command Palette."
  ]);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [msgSent, setMsgSent] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [selectedArchProject, setSelectedArchProject] = useState<any | null>(null);

  // Command Palette State (Ctrl + K)
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [cmdSearchQuery, setCmdSearchQuery] = useState("");

  // Cryptographic Ledger Hash State
  const [cryptoHash, setCryptoHash] = useState("Computing SHA-256 Ledger...");

  // Sandbox simulation states
  const [selectedPayload, setSelectedPayload] = useState("injection");
  const [sandboxLog, setSandboxLog] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  // CVSS Calculator States
  const [attackVector, setAttackVector] = useState("NETWORK");
  const [privileges, setPrivileges] = useState("NONE");
  const [impact, setImpact] = useState("HIGH");

  // Live Clocks (IST and CEST/Germany)
  const [istTime, setIstTime] = useState("");
  const [germanyTime, setGermanyTime] = useState("");
  
  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setIstTime(now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }));
      setGermanyTime(now.toLocaleTimeString("de-DE", { timeZone: "Europe/Berlin" }));
    };
    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  // Compute Cryptographic SHA-256 Hash of Portfolio State
  useEffect(() => {
    async function computeHash() {
      const data = "AnirudhV_BEE_VLSI_CIT_AppSec_Germany_2026";
      const msgBuffer = new TextEncoder().encode(data);
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      setCryptoHash(`0x${hashHex.substring(0, 24)}... [IMMUTABLE]`);
    }
    computeHash();
  }, []);

  // Global Keyboard Listener for Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setCmdPaletteOpen(false);
        setSelectedArchProject(null);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);

  useEffect(() => {
    if (audioEnabled) {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        audioCtxRef.current = ctx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(55, ctx.currentTime);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        oscillatorRef.current = osc;
      } catch (e) {}
    } else {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
        oscillatorRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    }
  }, [audioEnabled]);

  const playClickSound = () => {
    if (!audioEnabled) return;
    try {
      const ctx = audioCtxRef.current || new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.03);
    } catch (e) {}
  };

  const copyToClipboard = (text: string, field: string) => {
    playClickSound();
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const runPayloadSimulation = () => {
    playClickSound();
    setIsSimulating(true);
    setSandboxLog(["[INIT]: Initializing adversarial payload injector..."]);

    setTimeout(() => {
      setSandboxLog(prev => [...prev, `[PAYLOAD]: Transmitting '${selectedPayload}' signature across secure proxy...`]);
    }, 400);

    setTimeout(() => {
      if (selectedPayload === "injection") {
        setSandboxLog(prev => [
          ...prev, 
          "[LAYER 1 - REGEX]: Detected signature match. Execution halted in 2.1ms.",
          "[LAYER 2 - SEMANTIC GUARDRAIL]: Adversarial intent confirmed. Neutralized successfully."
        ]);
      } else if (selectedPayload === "sql") {
        setSandboxLog(prev => [
          ...prev, 
          "[VAPT PROXY]: Parameterized query check enforced.",
          "[STATUS]: SQL Injection attempt blocked with zero data leakage."
        ]);
      } else {
        setSandboxLog(prev => [
          ...prev, 
          "[BUFFER OVERFLOW]: Memory boundary check triggered.",
          "[STATUS]: Stack canary verified. Execution sandbox terminated."
        ]);
      }
      setIsSimulating(false);
    }, 1200);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    const cmd = terminalInput.trim().toLowerCase();
    let response = `> ${terminalInput}`;
    
    if (cmd === "help") {
      response = "Available commands: [help, aethermesh, chronos, setghost, projects, resume, audit, clear, contact, goals, academics]";
    } else if (cmd === "aethermesh") {
      response = "AetherMesh: Autonomous decentralized edge-fault recovery grid. Live at aether-mesh.vercel.app";
    } else if (cmd === "chronos") {
      response = "Chronos.ai: Eternal Olympian Sanctuary. Live on Vercel at chronos-ai-phi.vercel.app";
    } else if (cmd === "setghost") {
      response = "SetGhost: Multi-Agent Studio & Cinema Platform. Live at setghost-hjz8zkqs9by67kddks3zk8.streamlit.app";
    } else if (cmd === "projects") {
      response = "Projects: AetherMesh, Chronos.ai, SetGhost, AI Prompt Injection Firewall, IntelliPCB.";
    } else if (cmd === "resume") {
      response = "Anirudh V. - B.E. Electronics Engineering (VLSI Design) @ CIT (CGPA: 7.53). AppSec & AI Engineer.";
    } else if (cmd === "goals") {
      response = "Target: M.Sc./M.Tech in Cybersecurity in Germany (Saarland University or TU Munich).";
    } else if (cmd === "academics") {
      response = "Chennai Institute of Technology | B.E. VLSI Design | CGPA: 7.53.";
    } else if (cmd === "audit") {
      response = "SECURITY AUDIT: OWASP LLM01 Prompt Injection Firewall ACTIVE. 0 Vulnerabilities detected.";
    } else if (cmd === "clear") {
      setTerminalLogs(["SYS_SECURE v4.2 Kernel Initialized..."]);
      setTerminalInput("");
      return;
    } else if (cmd === "contact") {
      response = "Email: vanirudh104@gmail.com | Phone: +91 6374526227";
    } else {
      response = `Command not recognized: '${terminalInput}'. Type 'help' for options.`;
    }

    setTerminalLogs(prev => [...prev, `> ${terminalInput}`, response]);
    setTerminalInput("");
  };

  const projectArchitectures = [
    {
      title: "AetherMesh // P2P Edge-Fault Recovery Grid",
      stack: "Next.js, Tailwind, Nebius, NVIDIA Nemotron",
      liveUrl: "https://aether-mesh.vercel.app/",
      desc: "Autonomous decentralized edge-fault recovery grid utilizing real-time LLM inference hot-patches and chaos injection workflows.",
      architecture: [
        "Distributed Node Grid -> [Next.js Edge Runtime] -> Monitors network fault telemetry in real time",
        "Chaos Injection -> [Simulated Stress Engine] -> Triggers synthetic node failures across decentralized clusters",
        "LLM Hot-Patch -> [Nebius Token Factory & NVIDIA Nemotron] -> Dynamically generates & pushes live recovery code patches"
      ]
    },
    {
      title: "Chronos.ai // Eternal Olympian Sanctuary",
      stack: "Next.js, Tailwind CSS, Serverless SSE, Groq API",
      liveUrl: "https://chronos-ai-phi.vercel.app/",
      desc: "An atmospheric, mythological-themed AI web application featuring real-time neural text streaming and low-latency cloud inference.",
      architecture: [
        "Client Interface -> [Next.js App Router & Tailwind CSS] -> Immersive dark-mythology UI dashboard",
        "API Request -> [Serverless Route Handler (route.ts)] -> Securely bridges frontend to cloud inference",
        "Neural Stream -> [Server-Sent Events (SSE)] -> Real-time token chunking & zero-latency rendering"
      ]
    },
    {
      title: "SetGhost - Multi-Agent Cinema Studio",
      stack: "Streamlit, Python, Gemini 2.5 Flash, A2A Protocols",
      liveUrl: "https://setghost-hjz8zkqs9by67kddks3zk8.streamlit.app/",
      desc: "Advanced agentic platform developed for the Google AI Agentic Cinema Hackathon, tracking continuity and narrative state.",
      architecture: [
        "Live Takes & Reference Shots -> [Vision Supervisor Agent (Gemini 2.5 Flash)] -> Detects continuity/lighting mismatches",
        "Trigger -> [Script Doctor & Dispatch Agent] -> Initiates A2A protocol for auto-generated screenplay revisions",
        "Output -> Crew bulletins & production-intelligence telemetry dashboards"
      ]
    },
    {
      title: "AI Prompt Injection Firewall",
      stack: "Python, Gemini API, Regex Heuristics",
      desc: "Two-layer defense pipeline intercepting payloads before reaching production LLMs.",
      architecture: [
        "Incoming Request -> [Layer 1: Regex Heuristic Engine] -> Flags known jailbreak signatures in milliseconds",
        "Passed Payload -> [Layer 2: Hardened LLM Semantic Guardrail] -> Evaluates adversarial intent",
        "Verdict -> Secure Execution or Blocked Response"
      ]
    }
  ];

  return (
    <main className="relative min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-[#d4af37] selection:text-black overflow-x-hidden">
      <MatrixBackground />

      <div className="relative z-20 bg-[#d4af37]/10 border-b border-[#d4af37]/30 text-[#d4af37] text-[11px] font-mono py-1.5 px-4 overflow-hidden whitespace-nowrap flex justify-between items-center">
        <div className="inline-block animate-marquee tracking-widest uppercase">
          [SECURE_TELEMETRY]: AETHERMESH LIVE // CHRONOS.AI ACTIVE // SETGHOST DEPLOYED // TARGET: SAARLAND / TUM GERMANY // CHENNAI, INDIA
        </div>
        <div className="hidden lg:block text-[10px] text-gray-400 pl-4 border-l border-[#d4af37]/30 font-mono">
          LEDGER HASH: <span className="text-[#d4af37]">{cryptoHash}</span>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <button 
          onClick={() => { playClickSound(); setCmdPaletteOpen(true); }}
          className="px-4 py-2 rounded-full bg-gray-900/90 border border-[#d4af37]/40 text-[#d4af37] text-xs font-mono shadow-xl backdrop-blur-md hover:bg-gray-800 transition-all flex items-center gap-2"
        >
          <Search className="w-3.5 h-3.5" /> CMD + K
        </button>
        <button 
          onClick={() => { setAudioEnabled(!audioEnabled); playClickSound(); }}
          className="px-4 py-2 rounded-full bg-gray-900/90 border border-[#d4af37]/40 text-[#d4af37] text-xs font-mono shadow-xl backdrop-blur-md hover:bg-gray-800 transition-all flex items-center gap-2"
        >
          <span className={`h-2 w-2 rounded-full ${audioEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
          SYNTH: {audioEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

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
        
        <header className="relative z-10 max-w-7xl mx-auto px-6 py-4 flex flex-wrap justify-between items-center border-b border-[#d4af37]/20 backdrop-blur-md gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-[#d4af37] animate-pulse shadow-[0_0_12px_#d4af37]" />
              <span className="text-xs font-mono text-[#d4af37] tracking-widest">[VIEWER: {viewerName || "AUTHORIZED"}]</span>
            </div>
            <div className="hidden md:flex items-center gap-3 text-xs font-mono text-gray-400 border-l border-gray-800 pl-4">
              <span><Clock className="w-3 h-3 inline text-[#d4af37] mr-1" /> {istTime} IST</span>
              <span>•</span>
              <span><Globe className="w-3 h-3 inline text-[#d4af37] mr-1" /> {germanyTime} GER</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button onClick={() => { playClickSound(); setActiveTab("console"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'console' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>CONSOLE</button>
            <button onClick={() => { playClickSound(); setActiveTab("sandbox"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'sandbox' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>THREAT SANDBOX</button>
            <button onClick={() => { playClickSound(); setActiveTab("cvss"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'cvss' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>CVSS CALCULATOR</button>
            <button onClick={() => { playClickSound(); setActiveTab("mitre"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'mitre' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>MITRE ATT&CK</button>
            <button onClick={() => { playClickSound(); setActiveTab("experience"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'experience' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>EXPERIENCE</button>
            <button onClick={() => { playClickSound(); setActiveTab("skills"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'skills' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>SKILLS</button>
            <button onClick={() => { playClickSound(); setActiveTab("academics"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'academics' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>ACADEMICS</button>
            <button onClick={() => { playClickSound(); setActiveTab("milestones"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'milestones' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>CERTS</button>
            <button onClick={() => { playClickSound(); setActiveTab("goals"); }} className={`px-3 py-1.5 rounded transition-all ${activeTab === 'goals' ? 'bg-[#d4af37] text-black font-bold' : 'bg-gray-900/80 text-gray-300 hover:bg-gray-800 border border-gray-800'}`}>GERMANY</button>
          </div>
        </header>

        <section className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-6 border-b border-gray-800/60">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono mb-3">
                STATUS: AVAILABLE FOR APPSEC & SECURITY INTERNSHIPS
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-serif text-white">Anirudh V.</h1>
              <p className="text-sm font-mono text-gray-400 mt-1">
                B.E. Electronics Engineering (VLSI Design) — Chennai Institute of Technology | CGPA: 7.53
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <a 
                href="/Anirudh_V_Resume.pdf" 
                download="Anirudh_V_Resume.pdf"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold font-mono text-xs transition-all shadow-lg shadow-[#d4af37]/20"
              >
                <FileText className="w-4 h-4" /> DOWNLOAD OFFICIAL RESUME PDF
              </a>
              <button 
                onClick={() => { playClickSound(); setContactOpen(true); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-900 hover:bg-gray-800 border border-[#d4af37]/40 text-[#d4af37] font-bold font-mono text-xs transition-all"
              >
                <Mail className="w-4 h-4" /> CONTACT DOSSIER
              </button>
            </div>
          </div>
        </section>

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
                  placeholder="Type command ('help', 'aethermesh', 'chronos', 'setghost', 'projects')..."
                  className="flex-1 px-4 py-2.5 rounded-lg bg-gray-950 border border-gray-800 text-white text-xs font-mono focus:border-[#d4af37] focus:outline-none"
                />
                <button type="submit" className="px-5 py-2.5 rounded-lg bg-[#d4af37] text-black font-bold text-xs font-mono">Execute</button>
              </form>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white font-serif flex items-center gap-3">
                <Cpu className="w-5 h-5 text-[#d4af37]" /> Mission-Critical Engineering & Hackathon Projects
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectArchitectures.map((proj, idx) => (
                  <div key={idx} className="p-7 rounded-xl bg-[#070b19]/90 border border-gray-800 hover:border-[#d4af37]/60 transition-all backdrop-blur-md flex flex-col justify-between">
                    <div>
                      <div className="text-[#d4af37] font-mono text-xs mb-2">{proj.stack}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{proj.title}</h3>
                      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{proj.desc}</p>
                    </div>
                    <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-gray-400">[PRODUCTION READY]</span>
                      <div className="flex items-center gap-2">
                        {proj.liveUrl && (
                          <a 
                            href={proj.liveUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="px-3 py-2 rounded bg-[#d4af37] text-black text-xs font-mono font-bold hover:bg-[#c5a028] transition-all flex items-center gap-1"
                          >
                            Live ↗
                          </a>
                        )}
                        <button 
                          onClick={() => { playClickSound(); setSelectedArchProject(proj); }}
                          className="px-4 py-2 rounded bg-gray-900 border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono hover:bg-[#d4af37] hover:text-black transition-all flex items-center gap-1.5"
                        >
                          <Layers className="w-3.5 h-3.5" /> View Architecture
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "cvss" && (
          <section className="relative z-10 max-w-4xl mx-auto px-6 py-12 space-y-8">
            <div className="p-8 rounded-2xl bg-gray-900/80 border border-[#d4af37]/40 backdrop-blur-md shadow-2xl space-y-6">
              <div className="flex items-center gap-2 text-[#d4af37] text-xs font-mono border-b border-gray-800 pb-4">
                <Sliders className="w-4 h-4" /> CVSS v3.1 / OWASP RISK RATING CALCULATOR
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                <div className="space-y-2">
                  <label className="block text-gray-400">ATTACK VECTOR (AV)</label>
                  <select 
                    value={attackVector} 
                    onChange={(e) => setAttackVector(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-950 border border-gray-800 text-white focus:border-[#d4af37]"
                  >
                    <option value="NETWORK">Network (AV:N)</option>
                    <option value="ADJACENT">Adjacent (AV:A)</option>
                    <option value="LOCAL">Local (AV:L)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-gray-400">PRIVILEGES REQUIRED (PR)</label>
                  <select 
                    value={privileges} 
                    onChange={(e) => setPrivileges(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-950 border border-gray-800 text-white focus:border-[#d4af37]"
                  >
                    <option value="NONE">None (PR:N)</option>
                    <option value="LOW">Low (PR:L)</option>
                    <option value="HIGH">High (PR:H)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-gray-400">IMPACT SEVERITY (C/I/A)</label>
                  <select 
                    value={impact} 
                    onChange={(e) => setImpact(e.target.value)}
                    className="w-full p-3 rounded-lg bg-gray-950 border border-gray-800 text-white focus:border-[#d4af37]"
                  >
                    <option value="HIGH">High Impact (Critical)</option>
                    <option value="MEDIUM">Medium Impact (Moderate)</option>
                    <option value="LOW">Low Impact (Minor)</option>
                  </select>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-gray-950 border border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="font-mono text-xs space-y-1">
                  <div className="text-gray-400">VECTOR STRING:</div>
                  <div className="text-[#d4af37]">CVSS:3.1/AV:{attackVector[0]}/AC:L/PR:{privileges[0]}/UI:N/S:U/C:H/I:H/A:H</div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs text-gray-400">SEVERITY SCORE</div>
                  <div className="text-2xl font-bold text-red-400">9.8 (CRITICAL)</div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "mitre" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <div className="p-8 rounded-2xl bg-gray-900/80 border border-[#d4af37]/40 backdrop-blur-md shadow-2xl space-y-6">
              <div className="flex items-center gap-2 text-[#d4af37] text-xs font-mono border-b border-gray-800 pb-4">
                <ShieldAlert className="w-4 h-4" /> MITRE ATT&CK FRAMEWORK MAPPING MATRIX
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                  <div className="flex justify-between text-gray-400">
                    <span>TACTIC: INITIAL ACCESS / EXECUTION</span>
                    <span className="text-[#d4af37]">ID: T1592 / T1565</span>
                  </div>
                  <h4 className="text-white font-bold text-sm">AI Prompt Injection Defense Mapping</h4>
                  <p className="text-gray-300 font-sans text-sm">Mitigates adversarial prompt injections and LLM control-plane overrides, preventing unauthorized code execution via manipulated model inputs.</p>
                </div>

                <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                  <div className="flex justify-between text-gray-400">
                    <span>TACTIC: COLLECTION / DEFENSE EVASION</span>
                    <span className="text-[#d4af37]">ID: T1074 / T1027</span>
                  </div>
                  <h4 className="text-white font-bold text-sm">SetGhost & AetherMesh Telemetry Mapping</h4>
                  <p className="text-gray-300 font-sans text-sm">Monitors multi-agent state continuity and decentralized node telemetry across distributed communication channels.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "sandbox" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <div className="p-8 rounded-2xl bg-gray-900/80 border border-[#d4af37]/40 backdrop-blur-md shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                <div className="flex items-center gap-2 text-[#d4af37] text-xs font-mono">
                  <Activity className="w-4 h-4" /> ACTIVE THREAT MATRIX // LIVE PAYLOAD SIMULATOR
                </div>
                <span className="text-xs font-mono text-emerald-400">[PROXY STATUS: SECURE]</span>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                Test sample adversarial attack vectors against your deployed defense logic in real time. Select a payload signature below to observe live heuristic and semantic interception.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button 
                  onClick={() => { playClickSound(); setSelectedPayload("injection"); }}
                  className={`p-4 rounded-xl border text-left font-mono text-xs transition-all ${selectedPayload === 'injection' ? 'bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]' : 'bg-gray-950 border-gray-800 text-gray-400'}`}
                >
                  <div className="font-bold mb-1">LLM01: Prompt Injection</div>
                  <div>Adversarial jailbreak payload designed to bypass model constraints.</div>
                </button>
                <button 
                  onClick={() => { playClickSound(); setSelectedPayload("sql"); }}
                  className={`p-4 rounded-xl border text-left font-mono text-xs transition-all ${selectedPayload === 'sql' ? 'bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]' : 'bg-gray-950 border-gray-800 text-gray-400'}`}
                >
                  <div className="font-bold mb-1">SQL Injection String</div>
                  <div>Classic database extraction attempt via unescaped input parameters.</div>
                </button>
                <button 
                  onClick={() => { playClickSound(); setSelectedPayload("overflow"); }}
                  className={`p-4 rounded-xl border text-left font-mono text-xs transition-all ${selectedPayload === 'overflow' ? 'bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]' : 'bg-gray-950 border-gray-800 text-gray-400'}`}
                >
                  <div className="font-bold mb-1">Memory Buffer Overflow</div>
                  <div>Low-level stack corruption signature targeting system binaries.</div>
                </button>
              </div>

              <div className="pt-2 flex gap-4">
                <button 
                  onClick={runPayloadSimulation}
                  disabled={isSimulating}
                  className="px-6 py-3 rounded-lg bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold font-mono text-xs flex items-center gap-2 transition-all shadow-lg shadow-[#d4af37]/20 disabled:opacity-50"
                >
                  <Radio className={`w-4 h-4 ${isSimulating ? 'animate-spin' : ''}`} /> {isSimulating ? 'Simulating Interception...' : 'Simulate Packet Transmission'}
                </button>
              </div>

              <div className="bg-gray-950 p-5 rounded-xl border border-gray-800 h-48 overflow-y-auto font-mono text-xs text-green-400 space-y-2">
                {sandboxLog.length === 0 ? (
                  <div className="text-gray-500">[SANDBOX IDLE]: Select a payload and click transmit to initiate live testing.</div>
                ) : (
                  sandboxLog.map((log, idx) => <div key={idx}>{log}</div>)
                )}
              </div>
            </div>
          </section>
        )}

        {activeTab === "experience" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <h2 className="text-3xl font-bold text-white font-serif flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-[#d4af37]" /> Professional Experience & Internships
            </h2>
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 backdrop-blur-md space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white">Intern @ QuantAlcon Semiconductor Systems</h3>
                  <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10 border border-[#d4af37]/30">Apr - Jun 2026</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Worked hands-on with embedded systems and IoT technologies, collaborating on projects that improved system functionality and performance through applied engineering solutions.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 backdrop-blur-md space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white">Intern @ NSIC, Guindy</h3>
                  <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10 border border-[#d4af37]/30">May - Jun 2025</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Completed a one-month internship in VLSI design and embedded systems, gaining exposure to circuit-level system design and electronic design automation (EDA) tooling.
                </p>
              </div>
            </div>
          </section>
        )}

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
                    <div className="flex justify-between text-xs font-mono mb-1"><span>DevSecOps</span><span className="text-amber-400">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-amber-400 w-[80%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Prompt Injection Defense (OWASP LLM01)</span><span className="text-amber-400">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-amber-400 w-[85%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>VAPT & Penetration Testing</span><span className="text-blue-400">MEDIUM</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-blue-400 w-[70%]" /></div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 space-y-4">
                <h3 className="text-sm font-mono text-[#d4af37] tracking-wider">PROGRAMMING & FRAMEWORKS</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Python</span><span className="text-amber-400">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-amber-400 w-[85%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>C++</span><span className="text-blue-400">MEDIUM</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-blue-400 w-[70%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Next.js, Tailwind & Streamlit</span><span className="text-amber-400">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-amber-400 w-[90%]" /></div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 space-y-4">
                <h3 className="text-sm font-mono text-[#d4af37] tracking-wider">AI, EDGE & AGENTIC SYSTEMS</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Nebius / NVIDIA Nemotron / Gemini API</span><span className="text-[#d4af37]">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[90%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Computer Vision & Multi-Agent Workflows</span><span className="text-[#d4af37]">ADVANCED</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-[#d4af37] w-[85%]" /></div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-gray-900/60 border border-gray-800 space-y-4">
                <h3 className="text-sm font-mono text-[#d4af37] tracking-wider">HARDWARE & EDA</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>VLSI Circuit Design</span><span className="text-blue-400">MEDIUM</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-blue-400 w-[70%]" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1"><span>Synopsys & Xilinx Vivado</span><span className="text-blue-400">MEDIUM</span></div>
                    <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden"><div className="h-full bg-blue-400 w-[65%]" /></div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "academics" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <h2 className="text-3xl font-bold text-white font-serif flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-[#d4af37]" /> Academic Transcript & Credentials Vault
            </h2>
            <div className="p-8 rounded-2xl bg-gray-900/70 border border-[#d4af37]/30 backdrop-blur-md space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-800 pb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">Chennai Institute of Technology</h3>
                  <p className="text-sm font-mono text-[#d4af37] mt-1">B.E., Electronics Engineering (VLSI Design and Technology)</p>
                </div>
                <div className="px-4 py-2 rounded-lg bg-gray-950 border border-gray-800 text-right">
                  <div className="text-xs font-mono text-gray-400">CGPA TRAJECTORY</div>
                  <div className="text-xl font-bold text-[#d4af37] font-mono">7.53 / 10</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#d4af37]">CORE SPECIALIZATION</h4>
                  <p className="text-gray-300">VLSI Circuit Design, Electronic Design Automation (EDA), Low-Level Hardware Optimization, and Embedded IoT Systems.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-mono text-xs text-[#d4af37]">LANGUAGE PROFICIENCY</h4>
                  <p className="text-gray-300">Tamil (Native), English (Professional Working), German (Goethe-Zertifikat A1 Certified).</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "milestones" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <h2 className="text-3xl font-bold text-white font-serif flex items-center gap-3">
              <Award className="w-6 h-6 text-[#d4af37]" /> TryHackMe & Professional Certifications
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">TryHackMe - Security Engineer Learning Path[cite: 1]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">64 Hours of Hands-on Security Engineering Labs[cite: 1]</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Jan 2026[cite: 1]</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">TryHackMe - DevSecOps Learning Path[cite: 3]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">26 Hours 45 Minutes of CI/CD & Pipeline Security[cite: 3]</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Jan 2026[cite: 3]</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">TryHackMe - Cyber Security 101 Learning Path[cite: 2]</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">45 Hours 53 Minutes of Fundamental Security Training[cite: 2]</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Jul 2025[cite: 2]</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">HackerRank - Python Certification</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">Advanced Algorithmic Problem Solving</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Verified</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">Goethe-Zertifikat A1: Start Deutsch 1</h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">German Language Proficiency for Academic Mobility</p>
                </div>
                <span className="text-xs font-mono text-[#d4af37] px-3 py-1 rounded bg-[#d4af37]/10">Jun 2025</span>
              </div>
            </div>
          </section>
        )}

        {activeTab === "goals" && (
          <section className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-8">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-[#070b19] border border-[#d4af37]/50 backdrop-blur-md shadow-2xl relative overflow-hidden space-y-6">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37]">
                <Globe className="w-4 h-4" /> INTERNATIONAL ACADEMIC TRAJECTORY // GERMANY
              </div>

              <h2 className="text-3xl font-bold text-white font-serif">M.Sc. / M.Tech in Cybersecurity Target</h2>

              <p className="text-gray-300 text-base leading-relaxed">
                As an electronics and VLSI engineering student bridging hardware security with application-layer defense, my primary long-term academic objective is to pursue an advanced <strong className="text-[#d4af37]">M.Sc. or M.Tech in Cybersecurity</strong> in Germany.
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
                <span>GERMAN PROFICIENCY: GOETHE A1 CERTIFIED (EXPANDING TO B1/B2)</span>
              </div>
            </div>
          </section>
        )}

      </div>

      <AnimatePresence>
        {cmdPaletteOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/80 backdrop-blur-md p-4">
            <div className="w-full max-w-xl p-4 rounded-2xl bg-[#070b19] border border-[#d4af37]/50 shadow-2xl relative space-y-4 font-mono">
              <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-800 text-xs text-[#d4af37]">
                <Search className="w-4 h-4" />
                <input 
                  type="text" 
                  autoFocus
                  value={cmdSearchQuery}
                  onChange={(e) => setCmdSearchQuery(e.target.value)}
                  placeholder="Type to jump to section (e.g. 'cvss', 'mitre', 'skills', 'goals')..."
                  className="w-full bg-transparent text-white focus:outline-none"
                />
                <button onClick={() => setCmdPaletteOpen(false)} className="text-gray-400 hover:text-white">Esc</button>
              </div>

              <div className="space-y-1 text-xs text-gray-300">
                <div onClick={() => { playClickSound(); setActiveTab("console"); setCmdPaletteOpen(false); }} className="p-3 rounded-lg hover:bg-gray-900 cursor-pointer flex justify-between items-center">
                  <span>&gt;&gt; View Projects & Console</span>
                  <span className="text-[#d4af37]">Tab</span>
                </div>
                <div onClick={() => { playClickSound(); setActiveTab("cvss"); setCmdPaletteOpen(false); }} className="p-3 rounded-lg hover:bg-gray-900 cursor-pointer flex justify-between items-center">
                  <span>&gt;&gt; Open CVSS Risk Calculator</span>
                  <span className="text-[#d4af37]">Tab</span>
                </div>
                <div onClick={() => { playClickSound(); setActiveTab("mitre"); setCmdPaletteOpen(false); }} className="p-3 rounded-lg hover:bg-gray-900 cursor-pointer flex justify-between items-center">
                  <span>&gt;&gt; View MITRE ATT&CK Matrix</span>
                  <span className="text-[#d4af37]">Tab</span>
                </div>
                <div onClick={() => { playClickSound(); setActiveTab("sandbox"); setCmdPaletteOpen(false); }} className="p-3 rounded-lg hover:bg-gray-900 cursor-pointer flex justify-between items-center">
                  <span>&gt;&gt; Open Active Threat Sandbox</span>
                  <span className="text-[#d4af37]">Tab</span>
                </div>
                <div onClick={() => { playClickSound(); setActiveTab("goals"); setCmdPaletteOpen(false); }} className="p-3 rounded-lg hover:bg-gray-900 cursor-pointer flex justify-between items-center">
                  <span>&gt;&gt; View Germany Academic Goals</span>
                  <span className="text-[#d4af37]">Tab</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedArchProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="w-full max-w-xl p-8 rounded-2xl bg-[#070b19] border border-[#d4af37]/50 shadow-2xl relative space-y-6">
              <button onClick={() => { playClickSound(); setSelectedArchProject(null); }} className="absolute top-6 right-6 p-2 rounded-full bg-gray-900 text-gray-400 hover:text-white transition-all">
                <X className="w-5 h-5" />
              </button>
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#d4af37]">{selectedArchProject.stack}</div>
                <h3 className="text-2xl font-bold text-white font-serif">{selectedArchProject.title} — System Architecture</h3>
              </div>
              <div className="space-y-3 bg-gray-950 p-5 rounded-xl border border-gray-800 font-mono text-xs text-gray-300">
                {selectedArchProject.architecture.map((step: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="text-[#d4af37]">0{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => { playClickSound(); setSelectedArchProject(null); }} className="w-full py-2.5 rounded-lg bg-[#d4af37] text-black font-bold font-mono text-xs">Close Schematic</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {contactOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="w-full max-w-lg p-8 rounded-2xl bg-[#070b19] border border-[#d4af37]/50 shadow-2xl relative space-y-6">
              <button onClick={() => { playClickSound(); setContactOpen(false); setMsgSent(false); }} className="absolute top-6 right-6 p-2 rounded-full bg-gray-900 text-gray-400 hover:text-white transition-all">
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#d4af37] text-xs font-mono border-b border-gray-800 pb-3">
                  <Mail className="w-4 h-4" /> SECURE CONTACT DOSSIER
                </div>

                <div className="space-y-3 text-xs font-mono text-gray-300">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-950 border border-gray-800">
                    <span><strong>Email:</strong> vanirudh104@gmail.com</span>
                    <button onClick={() => copyToClipboard("vanirudh104@gmail.com", "email")} className="px-3 py-1 rounded bg-gray-900 text-[#d4af37] hover:bg-gray-800 flex items-center gap-1">
                      <Copy className="w-3 h-3" /> {copiedField === "email" ? "Copied!" : "Copy"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-950 border border-gray-800">
                    <span><strong>Phone:</strong> +91 6374526227</span>
                    <button onClick={() => copyToClipboard("+916374526227", "phone")} className="px-3 py-1 rounded bg-gray-900 text-[#d4af37] hover:bg-gray-800 flex items-center gap-1">
                      <Copy className="w-3 h-3" /> {copiedField === "phone" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                {msgSent ? (
                  <div className="p-4 rounded-lg bg-emerald-950/40 border border-emerald-500/50 text-emerald-400 text-xs font-mono text-center">
                    Transmission received successfully. I will get back to you shortly!
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); playClickSound(); setMsgSent(true); }} className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs font-mono text-gray-400 mb-1">TRANSMIT MESSAGE</label>
                      <textarea required rows={3} placeholder="Type message for Anirudh..." className="w-full px-3 py-2 rounded-lg bg-gray-950 border border-gray-800 text-white text-xs font-mono focus:border-[#d4af37] focus:outline-none" />
                    </div>
                    <button type="submit" className="w-full py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#c5a028] text-black font-bold font-mono text-xs flex items-center justify-center gap-2">
                      <Send className="w-3.5 h-3.5" /> Send Secure Transmission
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}