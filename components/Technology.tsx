"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BIOTECH_DATA, ResearchArea } from "@/data/biotechData";
import SectionReveal from "./SectionReveal";
import { ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";

export default function Technology() {
  const [activeCard, setActiveCard] = useState<string>(BIOTECH_DATA.researchAreas[0].id);

  const renderCardSvg = (type: ResearchArea["svgType"], isHovered: boolean) => {
    switch (type) {
      case "enzyme":
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="45" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1.5" />
            <motion.path
              d="M 30 60 Q 60 20 90 60 Q 60 100 30 60 Z"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              animate={isHovered ? { rotate: 180 } : { rotate: 0 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              style={{ originX: "60px", originY: "60px" }}
            />
            <circle cx="60" cy="60" r="8" fill="#34d399" className="animate-pulse" />
          </svg>
        );

      case "cell":
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <rect x="25" y="25" width="70" height="70" rx="16" fill="none" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="1.5" />
            <line x1="25" y1="60" x2="95" y2="60" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" className="animate-signal-flow" />
            <line x1="60" y1="25" x2="60" y2="95" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 4" className="animate-signal-flow" />
            <circle cx="60" cy="60" r="12" fill="rgba(16, 185, 129, 0.3)" stroke="#10b981" strokeWidth="2" />
          </svg>
        );

      case "nanoparticle":
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="40" fill="rgba(7, 20, 15, 0.6)" stroke="#34d399" strokeWidth="2" strokeDasharray="6 4" />
            {[0, 60, 120, 180, 240, 300].map((angle, idx) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 60 + Math.cos(rad) * 40;
              const cy = 60 + Math.sin(rad) * 40;
              return <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#10b981" />;
            })}
            <circle cx="60" cy="60" r="14" fill="#a7f3d0" opacity="0.8" />
          </svg>
        );

      case "ai":
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <polygon points="60,20 95,40 95,80 60,100 25,80 25,40" fill="none" stroke="#10b981" strokeWidth="1.5" />
            <polygon points="60,35 80,48 80,72 60,85 40,72 40,48" fill="none" stroke="#34d399" strokeWidth="1" opacity="0.7" />
            <line x1="60" y1="20" x2="60" y2="100" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
            <line x1="25" y1="40" x2="95" y2="80" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
            <line x1="25" y1="80" x2="95" y2="40" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
          </svg>
        );
    }
  };

  return (
    <section id="technology" className="py-24 relative bg-[#030806] border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase">// 02. Core Technologies</span>
            <div className="h-px bg-emerald-500/20 flex-1 max-w-xs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-100 tracking-tight">
                Architectures of{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
                  Synthetic Life
                </span>
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md font-normal">
              Our 4 computational and synthetic biological platforms operate in tandem to engineer deterministic disease interventions.
            </p>
          </div>
        </SectionReveal>

        {/* Interactive 4 Research Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BIOTECH_DATA.researchAreas.map((area, index) => {
            const isHovered = activeCard === area.id;

            return (
              <SectionReveal key={area.id} delay={0.1 * index}>
                <div
                  onMouseEnter={() => setActiveCard(area.id)}
                  className={`relative rounded-3xl p-8 transition-all duration-500 cursor-pointer overflow-hidden border ${
                    isHovered
                      ? "bg-emerald-950/40 border-emerald-400/60 shadow-2xl shadow-emerald-500/20 scale-[1.01]"
                      : "bg-[#07140f]/60 border-emerald-500/15 hover:border-emerald-500/30"
                  }`}
                >
                  {/* Glowing Corner Indicator */}
                  {isHovered && (
                    <motion.div
                      layoutId="cardGlow"
                      className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none"
                    />
                  )}

                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <span className="font-mono text-sm font-bold text-emerald-400/70">{area.number}</span>
                      <h3 className="text-2xl font-bold text-slate-100 mt-1">{area.title}</h3>
                      <div className="text-xs font-mono text-emerald-300 mt-1">{area.tagline}</div>
                    </div>

                    {/* Scientific Visual SVG Container */}
                    <div className="w-16 h-16 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 p-2 flex items-center justify-center shrink-0">
                      {renderCardSvg(area.svgType, isHovered)}
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed font-sans mb-6">
                    {area.description}
                  </p>

                  {/* Supporting Applications & Metrics */}
                  <div className="border-t border-emerald-500/15 pt-6 space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs text-emerald-300">
                      <span>KEY METRIC:</span>
                      <span className="font-bold text-emerald-300">{area.metrics}</span>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                        Primary Applications:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {area.applications.map((app) => (
                          <span
                            key={app}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/25 font-mono text-[11px] text-emerald-200"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover Arrow Trigger Indicator */}
                  <div className="mt-6 flex items-center justify-end font-mono text-xs text-emerald-400 gap-1">
                    <span>EXPLORE PLATFORM SPEC</span>
                    <ArrowUpRight className={`w-4 h-4 transition-transform ${isHovered ? "translate-x-1 -translate-y-1 text-emerald-300" : ""}`} />
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
