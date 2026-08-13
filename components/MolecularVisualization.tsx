"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BIOTECH_DATA } from "@/data/biotechData";
import SectionReveal from "./SectionReveal";
import { Play, Pause, RefreshCw, X, Sparkles, Activity, Cpu, Layers } from "lucide-react";

export default function MolecularVisualization({ reducedMotion }: { reducedMotion: boolean }) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("node-1");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(!reducedMotion);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const nodes = BIOTECH_DATA.visualizationNodes;
  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  // Canvas particle stream along network connections
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth || 800);
    let height = (canvas.height = canvas.offsetHeight || 450);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Network connection edges between node coordinates (in percentages)
    const connections = [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 0, to: 3 },
      { from: 1, to: 3 },
      { from: 2, to: 4 },
      { from: 3, to: 4 },
    ];

    let t = 0;

    const draw = () => {
      if (isPlaying) t += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw Connection Lines
      connections.forEach(({ from, to }) => {
        const n1 = nodes[from];
        const n2 = nodes[to];

        const x1 = (n1.x / 100) * width;
        const y1 = (n1.y / 100) * height;
        const x2 = (n2.x / 100) * width;
        const y2 = (n2.y / 100) * height;

        const isHighlighted =
          hoveredNodeId === n1.id ||
          hoveredNodeId === n2.id ||
          selectedNodeId === n1.id ||
          selectedNodeId === n2.id;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = isHighlighted
          ? "rgba(52, 211, 153, 0.7)"
          : "rgba(16, 185, 129, 0.2)";
        ctx.lineWidth = isHighlighted ? 2 : 1;
        ctx.stroke();

        // Animated Signal Particle along connection
        if (isPlaying) {
          const progress = (t % 1 + (from * 0.2)) % 1;
          const px = x1 + (x2 - x1) * progress;
          const py = y1 + (y2 - y1) * progress;

          ctx.beginPath();
          ctx.arc(px, py, isHighlighted ? 3.5 : 2, 0, Math.PI * 2);
          ctx.fillStyle = isHighlighted ? "#34d399" : "#10b981";
          ctx.shadowColor = "#34d399";
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, hoveredNodeId, selectedNodeId, nodes]);

  return (
    <section id="visualization" className="py-24 relative bg-[#030806] border-t border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase">// 03. Interactive Visualizer</span>
            <div className="h-px bg-emerald-500/20 flex-1 max-w-xs" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-100 tracking-tight">
                Living Molecular{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
                  Network & Pathway Matrix
                </span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2 hover:bg-emerald-900/60 transition-colors"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? "Pause Simulation" : "Resume Simulation"}</span>
              </button>
            </div>
          </div>
        </SectionReveal>

        {/* Visualizer Interactive Container */}
        <SectionReveal delay={0.2}>
          <div className="relative rounded-3xl glass-panel border border-emerald-500/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[520px] shadow-2xl shadow-emerald-950/60">
            {/* Left Interactive Canvas Area */}
            <div className="lg:col-span-8 relative min-h-[400px] sm:min-h-[480px] bg-bio-grid bg-[#040e0b]">
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

              {/* Clickable SVG Interactive Nodes */}
              <div className="absolute inset-0">
                {nodes.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  const isHovered = hoveredNodeId === node.id;

                  return (
                    <div
                      key={node.id}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group"
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      aria-label={`Select biological node ${node.name}`}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      {/* Outer Glowing Pulsing Ring */}
                      <div
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isSelected
                            ? "bg-emerald-500/30 border-emerald-300 scale-125 shadow-lg shadow-emerald-400/50"
                            : isHovered
                            ? "bg-emerald-500/20 border-emerald-400 scale-110"
                            : "bg-emerald-950/80 border-emerald-500/40"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full transition-all ${
                            isSelected ? "bg-emerald-300 scale-110" : "bg-emerald-400"
                          }`}
                        />
                      </div>

                      {/* Node Label Tooltip on Canvas */}
                      <div
                        className={`absolute top-14 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg font-mono text-[10px] border transition-all ${
                          isSelected
                            ? "bg-emerald-950 border-emerald-400 text-emerald-200 shadow-md"
                            : "bg-emerald-950/80 border-emerald-500/20 text-slate-300 group-hover:text-emerald-300"
                        }`}
                      >
                        {node.name}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Instructions Bar */}
              <div className="absolute bottom-4 left-4 font-mono text-[11px] text-emerald-400/80 bg-emerald-950/90 border border-emerald-500/25 px-3 py-1.5 rounded-xl backdrop-blur-md flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
                <span>Hover or click nodes to inspect binding kinetics</span>
              </div>
            </div>

            {/* Right Node Details Information Panel */}
            <div className="lg:col-span-4 bg-[#071712] border-t lg:border-t-0 lg:border-l border-emerald-500/20 p-6 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-emerald-500/20 pb-4">
                    <div>
                      <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest">
                        {selectedNode.type}
                      </span>
                      <h3 className="text-xl font-bold text-slate-100 mt-1">{selectedNode.name}</h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[10px]">
                      {selectedNode.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {selectedNode.details}
                  </p>

                  <div className="space-y-3 bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/20 font-mono text-xs">
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Binding Affinity ($K_d$):</span>
                      <span className="text-emerald-300 font-bold">{selectedNode.bindingAffinity}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Catalytic Flux:</span>
                      <span className="text-emerald-300 font-bold">{selectedNode.fluxRate}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-300">
                      <span className="text-slate-400">Genomic Locus:</span>
                      <span className="text-emerald-300 font-bold">Chr-17q21</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      Target Pathway Linkages:
                    </div>
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-emerald-300">
                      <span className="bg-emerald-950 border border-emerald-500/30 px-2 py-1 rounded">p53 Signaling</span>
                      <span className="bg-emerald-950 border border-emerald-500/30 px-2 py-1 rounded">mTOR Cascade</span>
                      <span className="bg-emerald-950 border border-emerald-500/30 px-2 py-1 rounded">JAK-STAT</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6 border-t border-emerald-500/20 text-center">
                <span className="font-mono text-[10px] text-slate-400">
                  REAL-TIME SIMULATION ENGINE v4.2
                </span>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
