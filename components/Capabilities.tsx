"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BIOTECH_DATA } from "@/data/biotechData";
import SectionReveal from "./SectionReveal";
import { CheckCircle2, ArrowRight, Layers, Workflow, Check, Shield } from "lucide-react";

export default function Capabilities() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="capabilities" className="py-24 relative bg-[#030806] border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase">// 04. Capabilities & Lifecycle</span>
            <div className="h-px bg-emerald-500/20 flex-1 max-w-xs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-100 tracking-tight">
                From Sequence to{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
                  Clinical Scale
                </span>
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md font-normal">
              Our 4-stage end-to-end synthetic biological workflow translates candidate molecules into validated biomanufactured payloads.
            </p>
          </div>
        </SectionReveal>

        {/* Sequential Timeline Progression Bar */}
        <SectionReveal delay={0.1}>
          <div className="relative mb-12 hidden md:block">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-emerald-950 -translate-y-1/2 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-300"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                viewport={{ once: true }}
              />
            </div>

            <div className="relative z-10 flex justify-between items-center">
              {BIOTECH_DATA.capabilities.map((cap, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={cap.step}
                    onClick={() => setActiveStep(idx)}
                    className="flex flex-col items-center gap-2 group focus:outline-none"
                  >
                    <div
                      className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                        isActive
                          ? "bg-emerald-400 border-emerald-300 text-emerald-950 scale-110 shadow-lg shadow-emerald-400/30"
                          : "bg-emerald-950 border-emerald-500/40 text-emerald-300 group-hover:border-emerald-400"
                      }`}
                    >
                      {cap.step}
                    </div>
                    <span
                      className={`font-mono text-xs transition-colors ${
                        isActive ? "text-emerald-300 font-bold" : "text-slate-400 group-hover:text-slate-200"
                      }`}
                    >
                      {cap.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* 4 Cards Grid Layout for Detailed View */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BIOTECH_DATA.capabilities.map((item, index) => {
            const isSelected = activeStep === index;

            return (
              <SectionReveal key={item.step} delay={0.1 * index}>
                <div
                  onClick={() => setActiveStep(index)}
                  className={`rounded-3xl p-6 border transition-all duration-500 h-full flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "bg-emerald-950/40 border-emerald-400/60 shadow-xl shadow-emerald-500/20 scale-[1.02]"
                      : "bg-[#07140f]/60 border-emerald-500/15 hover:border-emerald-500/30"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xl font-extrabold text-emerald-400">{item.step}</span>
                      <span className="font-mono text-[10px] text-slate-400 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-500/20">
                        {item.timeline}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-100">{item.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{item.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-emerald-500/15 space-y-3">
                    <div className="font-mono text-[11px] text-emerald-300 font-medium">
                      DELIVERABLE: <span className="text-slate-200">{item.output}</span>
                    </div>
                    <ul className="space-y-1.5 font-sans text-xs text-slate-400">
                      {item.details.map((d) => (
                        <li key={d} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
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
