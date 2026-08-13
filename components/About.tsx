"use client";

import { motion } from "framer-motion";
import { BIOTECH_DATA } from "@/data/biotechData";
import SectionReveal from "./SectionReveal";
import { Cpu, ShieldCheck, Microscope, Flame } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Cpu,
      title: "In-Silico First",
      desc: "Generative sequence models filter millions of target permutations in seconds.",
    },
    {
      icon: Microscope,
      title: "Sub-Angstrom Resolution",
      desc: "Cryo-EM 3D reconstructions validate real atomic coordinate alignment.",
    },
    {
      icon: ShieldCheck,
      title: "Zero Off-Target Cleavage",
      desc: "High-fidelityCas12a variant engineered for strict site specificity.",
    },
    {
      icon: Flame,
      title: "Continuous Biosynthesis",
      desc: "Bioreactor scale-up systems optimized for high yield mRNA/protein recovery.",
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#030806] border-t border-emerald-500/10 overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header Metadata */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase">// 01. Philosophy & Innovation</span>
            <div className="h-px bg-emerald-500/20 flex-1 max-w-xs" />
          </div>
        </SectionReveal>

        {/* Editorial Layout: Large Statement & Supporting Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-7 space-y-6">
            <SectionReveal delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-100 leading-[1.15] tracking-tight">
                “We translate biological complexity into{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
                  measurable possibilities.
                </span>”
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                {BIOTECH_DATA.company.aboutDescription}
              </p>
            </SectionReveal>

            <SectionReveal delay={0.3}>
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 flex items-center justify-between font-mono text-xs text-emerald-300">
                <span>PLATFORM LATENCY: &lt;12ms</span>
                <span>DATA INTEGRITY: 99.99%</span>
                <span>REGISTRY: CGMP_COMPLIANT</span>
              </div>
            </SectionReveal>
          </div>

          {/* Interactive Biological Pathway Simulation Card */}
          <div className="lg:col-span-5">
            <SectionReveal delay={0.3} direction="left">
              <div className="glass-panel rounded-3xl p-6 border border-emerald-500/25 relative overflow-hidden group">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-4 mb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>CELLULAR_MEMBRANE_SIMULATION</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">FLUX_RATE: 1.4 THz</span>
                </div>

                {/* Animated Biological Membrane Graphic */}
                <div className="relative h-64 w-full rounded-2xl bg-[#05110d] border border-emerald-500/15 flex items-center justify-center p-4">
                  <svg viewBox="0 0 300 180" className="w-full h-full">
                    {/* Outer Cell Wall Lines */}
                    <path
                      d="M 20 90 Q 150 20 280 90 Q 150 160 20 90 Z"
                      fill="none"
                      stroke="rgba(16, 185, 129, 0.3)"
                      strokeWidth="2"
                    />
                    <path
                      d="M 40 90 Q 150 40 260 90 Q 150 140 40 90 Z"
                      fill="none"
                      stroke="rgba(52, 211, 153, 0.5)"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      className="animate-signal-flow"
                    />

                    {/* Membrane Receptors */}
                    {[60, 110, 160, 210, 240].map((cx, idx) => (
                      <g key={idx}>
                        <circle cx={cx} cy={90 + Math.sin(idx) * 15} r="6" fill="#10b981" />
                        <line
                          x1={cx}
                          y1={90 + Math.sin(idx) * 15}
                          x2={cx}
                          y2={40 + Math.sin(idx) * 15}
                          stroke="rgba(16, 185, 129, 0.4)"
                          strokeWidth="1"
                        />
                        <circle cx={cx} cy={40 + Math.sin(idx) * 15} r="3" fill="#a7f3d0" />
                      </g>
                    ))}

                    {/* Signal Wave Transduction */}
                    <motion.circle
                      cx="60"
                      cy="90"
                      r="4"
                      fill="#34d399"
                      animate={{
                        cx: [60, 150, 240],
                        cy: [90, 40, 90],
                        opacity: [0.2, 1, 0.2],
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </svg>

                  <div className="absolute bottom-3 left-4 font-mono text-[10px] text-emerald-400/80 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-500/20">
                    Transmembrane Signal Receptor #09 Active
                  </div>
                </div>

                <div className="mt-4 text-xs text-slate-300 leading-relaxed font-sans">
                  Targeted membrane receptors activate synthetic signal pathways only in malignant cell microenvironments, preventing systemic off-target reactivity.
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>

        {/* 4 Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <SectionReveal key={item.title} delay={0.1 * index}>
                <div className="glass-panel glass-panel-hover rounded-2xl p-6 border border-emerald-500/20 space-y-3 h-full">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-100">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
