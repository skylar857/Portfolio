"use client";

import MatrixBackground from "./MatrixBackground";
import { motion } from "framer-motion";
import { ShieldCheck, Terminal, Cpu, ArrowUpRight, Award, Briefcase, Lock, CheckCircle2 } from "lucide-react";

export default function PortfolioHome() {
  return (
    <main className="relative min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-[#d4af37] selection:text-black overflow-x-hidden">
      {/* GPU-Accelerated 3D Regal Background */}
      <MatrixBackground />

      {/* Top Executive Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-6xl mx-auto px-6 py-6 flex justify-between items-center border-b border-[#d4af37]/20 backdrop-blur-md"
      >
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-[#d4af37] animate-pulse shadow-[0_0_12px_#d4af37]" />
          <span className="text-xs font-mono text-[#d4af37] tracking-widest">[EXECUTIVE_PORTFOLIO // SECURE_NODE]</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
          <span>CHENNAI, IN</span>
          <span className="text-gray-700">|</span>
          <span className="text-[#d4af37]">APPSEC & AI ARCHITECT</span>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-mono tracking-wider shadow-inner">
            <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" /> Pre-Final Year VLSI & Security Engineering @ CIT
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white uppercase font-serif">
            Anirudh <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa771c]">V.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed font-light">
            Bridging hardware-level VLSI architectures with elite Application Security defenses, OWASP LLM prompt-injection firewalls, and multi-agent AI systems.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="https://github.com/skylar857" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3 rounded-md bg-[#d4af37] hover:bg-[#c5a028] text-black font-semibold transition-all shadow-lg shadow-[#d4af37]/20 text-sm tracking-wide"
            >
              Explore GitHub <ArrowUpRight className="w-4 h-4" />
            </a>
            <a 
              href="https://www.linkedin.com/in/anirudh-v-4b835b289/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3 rounded-md bg-gray-900/90 hover:bg-gray-800 border border-[#d4af37]/30 text-gray-200 transition-all text-sm tracking-wide backdrop-blur-md"
            >
              LinkedIn Profile <ArrowUpRight className="w-4 h-4 text-[#d4af37]" />
            </a>
          </div>
        </motion.div>

        {/* Featured Projects Grid with Scroll Animation */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 space-y-8"
        >
          <div className="flex items-center justify-between border-b border-[#d4af37]/20 pb-4">
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3 font-serif">
              <Terminal className="w-5 h-5 text-[#d4af37]" /> Featured Engineering Projects
            </h2>
            <span className="text-xs font-mono text-[#d4af37]/80 tracking-widest">[PRODUCTION & HACKATHON]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* SetGhost Project Card */}
            <div className="p-8 rounded-xl bg-[#070b19]/80 border border-gray-800 hover:border-[#d4af37]/60 transition-all duration-300 group backdrop-blur-md shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/10 transition-all" />
              <div className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">GOOGLE CLOUD HACKATHON // MULTI-AGENT</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors font-serif">SetGhost Studio</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Autonomous AI Line Producer powered by Google Gemini 2.5 Flash, multi-agent A2A protocols, and real-time telemetry calculations.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python</span>
                <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Streamlit</span>
                <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Gemini API</span>
              </div>
            </div>

            {/* AI Prompt Injection Firewall Card */}
            <div className="p-8 rounded-xl bg-[#070b19]/80 border border-gray-800 hover:border-[#d4af37]/60 transition-all duration-300 group backdrop-blur-md shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/10 transition-all" />
              <div className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">SECURITY ENGINEERING // OWASP LLM01</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors font-serif">AI Prompt Injection Firewall</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Two-layer defense proxy combining lightning-fast regex heuristic engines with semantic LLM guardrails to neutralize adversarial jailbreak payloads.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">AppSec</span>
                <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Security Proxies</span>
                <span className="px-3 py-1 rounded bg-gray-900 text-[#f3e5ab] text-xs font-mono border border-[#d4af37]/20">Python</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Technical Competencies Matrix */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 space-y-8 pb-24"
        >
          <div className="flex items-center justify-between border-b border-[#d4af37]/20 pb-4">
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3 font-serif">
              <Lock className="w-5 h-5 text-[#d4af37]" /> Core Technical Architecture
            </h2>
            <span className="text-xs font-mono text-[#d4af37]/80 tracking-widest">[SECURITY & SYSTEMS]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-gray-900/40 border border-gray-800 backdrop-blur-md">
              <h4 className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">APPLICATION SECURITY</h4>
              <p className="text-gray-300 text-sm leading-relaxed">DevSecOps, Prompt Injection Defense (OWASP LLM01), VAPT & Penetration Testing Fundamentals, Network Security.</p>
            </div>
            <div className="p-6 rounded-lg bg-gray-900/40 border border-gray-800 backdrop-blur-md">
              <h4 className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">ENGINEERING & AI</h4>
              <p className="text-gray-300 text-sm leading-relaxed">Python, C++, OpenCV, Streamlit, Multi-Agent Systems, Google Gemini API, Computer Vision Pipelines.</p>
            </div>
            <div className="p-6 rounded-lg bg-gray-900/40 border border-gray-800 backdrop-blur-md">
              <h4 className="text-[#d4af37] font-mono text-xs mb-3 tracking-widest">HARDWARE & SYSTEMS</h4>
              <p className="text-gray-300 text-sm leading-relaxed">VLSI Circuit Design, Synopsys, Xilinx Vivado, Embedded IoT Systems, Low-Level Optimization.</p>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}