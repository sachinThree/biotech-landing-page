"use client";

import { useState } from "react";
import { BIOTECH_DATA, ResearchPaper } from "@/data/biotechData";
import SectionReveal from "./SectionReveal";
import ResearchModal from "./ResearchModal";
import { ArrowUpRight, Calendar, BookOpen, Tag } from "lucide-react";

export default function Research() {
  const [selectedPaper, setSelectedPaper] = useState<ResearchPaper | null>(null);

  return (
    <section id="research" className="py-24 relative bg-[#030806] border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase">// 06. Publications & Insights</span>
            <div className="h-px bg-emerald-500/20 flex-1 max-w-xs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-100 tracking-tight">
                Peer-Reviewed{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
                  Discovery Papers
                </span>
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md font-normal">
              Our open scientific contributions publishing breakthrough methodologies in enzyme design, cell circuits, and LNP vectors.
            </p>
          </div>
        </SectionReveal>

        {/* 3 Research Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BIOTECH_DATA.papers.map((paper, index) => {
            return (
              <SectionReveal key={paper.id} delay={0.1 * index}>
                <div
                  onClick={() => setSelectedPaper(paper)}
                  className="group relative glass-panel rounded-3xl p-8 border border-emerald-500/25 transition-all duration-500 hover:border-emerald-400/60 hover:bg-emerald-950/40 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/20 cursor-pointer flex flex-col justify-between h-full"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                        {paper.category}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {paper.date}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors leading-snug">
                      {paper.title}
                    </h3>

                    <div className="font-mono text-[11px] text-emerald-400/80">{paper.journal}</div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-3">
                      {paper.abstract}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-emerald-500/15 flex items-center justify-between font-mono text-xs text-emerald-400 group-hover:text-emerald-300">
                    <span className="flex items-center gap-1.5 font-medium">
                      <BookOpen className="w-3.5 h-3.5" />
                      Read Abstract
                    </span>
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>

      {/* Research Abstract Modal */}
      <ResearchModal paper={selectedPaper} onClose={() => setSelectedPaper(null)} />
    </section>
  );
}
