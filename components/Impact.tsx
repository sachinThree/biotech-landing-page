"use client";

import { BIOTECH_DATA } from "@/data/biotechData";
import SectionReveal from "./SectionReveal";
import AnimatedCounter from "./AnimatedCounter";
import { Activity, ShieldCheck, Database, Globe2 } from "lucide-react";

export default function Impact() {
  return (
    <section id="impact" className="py-24 relative bg-[#030806] border-t border-emerald-500/10 overflow-hidden bg-bio-grid">
      {/* Glow Effects */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase">// 05. Empirical Impact</span>
            <div className="h-px bg-emerald-500/20 flex-1 max-w-xs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-100 tracking-tight">
                Quantifiable Scale in{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
                  Synthetic Biology
                </span>
              </h2>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400/80 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>LIVE PIPELINE AUDIT 2026</span>
            </div>
          </div>
        </SectionReveal>

        {/* 4 Metric Counter Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BIOTECH_DATA.metrics.map((metric, index) => {
            return (
              <SectionReveal key={metric.id} delay={0.1 * index}>
                <div className="glass-panel glass-panel-hover rounded-3xl p-8 border border-emerald-500/25 relative overflow-hidden flex flex-col justify-between h-full group">
                  {/* Subtle Background Radar Crosshair */}
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-emerald-500/40 border border-emerald-500/20 px-2 py-0.5 rounded">
                    {metric.badge}
                  </div>

                  <div className="space-y-4">
                    <div className="text-4xl sm:text-5xl font-mono font-extrabold text-emerald-300 tracking-tight">
                      <AnimatedCounter
                        value={metric.value}
                        suffix={metric.suffix}
                        decimals={metric.value % 1 !== 0 ? 1 : 0}
                      />
                    </div>
                    <h3 className="text-lg font-bold text-slate-100">{metric.label}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{metric.description}</p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-emerald-500/15 flex items-center justify-between font-mono text-[10px] text-emerald-400/70">
                    <span>INDEX_REF #{index + 101}</span>
                    <span>VERIFIED</span>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        {/* Scientific Live Ticker Strip */}
        <SectionReveal delay={0.4}>
          <div className="mt-16 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/20 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-emerald-300">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>SYNTHESIS RATE: 4.8 Gb / 24h</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <span>CRYO-EM RESOLUTION: 0.84Å</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400/90">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SAFETY COMPLIANCE: 100%</span>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
