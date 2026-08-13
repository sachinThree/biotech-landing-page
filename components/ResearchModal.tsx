"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ResearchPaper } from "@/data/biotechData";
import { X, BookOpen, ExternalLink, Tag, Calendar, Clock } from "lucide-react";

interface ResearchModalProps {
  paper: ResearchPaper | null;
  onClose: () => void;
}

export default function ResearchModal({ paper, onClose }: ResearchModalProps) {
  if (!paper) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl bg-[#071712] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-emerald-950/80 space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/80 transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs text-emerald-300">
                {paper.category}
              </span>
              <span className="font-mono text-xs text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {paper.date}
              </span>
              <span className="font-mono text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {paper.readTime}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-slate-100 leading-snug">{paper.title}</h2>
            <div className="font-mono text-xs text-emerald-400/90">{paper.journal}</div>
          </div>

          {/* Abstract Body */}
          <div className="space-y-3 pt-4 border-t border-emerald-500/20">
            <div className="font-mono text-xs text-emerald-400 uppercase tracking-widest">// Scientific Abstract</div>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">{paper.abstract}</p>
          </div>

          {/* DOI & Tags */}
          <div className="space-y-4 pt-4 border-t border-emerald-500/20">
            <div className="flex items-center justify-between font-mono text-xs text-slate-400">
              <span>DOI: {paper.doi}</span>
              <span className="text-emerald-400 font-semibold">PEER_REVIEWED</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {paper.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-500/20 font-mono text-[11px] text-emerald-300 flex items-center gap-1"
                >
                  <Tag className="w-3 h-3 text-emerald-400" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-300 font-medium text-xs hover:bg-emerald-900 transition-colors"
            >
              Close Publication
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
