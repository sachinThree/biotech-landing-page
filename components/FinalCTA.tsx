"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";
import { ArrowRight, Dna, Sparkles, Shield, Binary } from "lucide-react";
import { BIOTECH_DATA } from "@/data/biotechData";

interface FinalCTAProps {
  onOpenContact: () => void;
}

export default function FinalCTA({ onOpenContact }: FinalCTAProps) {
  return (
    <section className="py-28 relative bg-[#020604] border-t border-emerald-500/15 overflow-hidden">
      {/* Background Animated Biological Mesh */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1000 400">
          <motion.path
            d="M 0 200 Q 250 50 500 200 T 1000 200"
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            animate={{
              d: [
                "M 0 200 Q 250 50 500 200 T 1000 200",
                "M 0 200 Q 250 350 500 200 T 1000 200",
                "M 0 200 Q 250 50 500 200 T 1000 200",
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M 0 200 Q 250 350 500 200 T 1000 200"
            fill="none"
            stroke="#34d399"
            strokeWidth="2"
            strokeDasharray="8 8"
            animate={{
              d: [
                "M 0 200 Q 250 350 500 200 T 1000 200",
                "M 0 200 Q 250 50 500 200 T 1000 200",
                "M 0 200 Q 250 350 500 200 T 1000 200",
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial-glow pointer-events-none opacity-80" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <SectionReveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-mono text-xs mb-8">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>JOIN THE BIOLOGICAL SYNTHESIS REVOLUTION</span>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold text-slate-100 tracking-tight leading-[1.08] mb-6">
            The future of biology is <br />
            <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
              programmable.
            </span>
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal mb-10">
            Partner with {BIOTECH_DATA.company.name} to accelerate de novo drug discovery, engineer cell circuits, and unlock deterministic biological solutions.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenContact}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-emerald-400 via-mint-400 to-teal-300 text-emerald-950 font-bold text-base tracking-wide shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-400/50 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </SectionReveal>

        {/* Footer Links & Metadata inside Final Section */}
        <div className="mt-20 pt-10 border-t border-emerald-500/15 grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-xs font-mono text-slate-400">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <Dna className="w-4 h-4 text-emerald-400" />
            <span>{BIOTECH_DATA.company.name} © 2026</span>
          </div>

          <div className="text-center">
            <span>SYNTHETIC GENOMICS & AI PROTEIN DESIGN</span>
          </div>

          <div className="flex items-center justify-center md:justify-end gap-4 text-emerald-400/80">
            <a href="#hero" className="hover:text-emerald-300 transition-colors">Back to Top ↑</a>
          </div>
        </div>
      </div>
    </section>
  );
}
