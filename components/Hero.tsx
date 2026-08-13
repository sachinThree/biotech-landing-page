"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Dna, Activity, Sparkles, Binary, ChevronDown } from "lucide-react";
import { BIOTECH_DATA } from "@/data/biotechData";

interface HeroProps {
  onExploreClick: () => void;
  onResearchClick: () => void;
  reducedMotion: boolean;
}

export default function Hero({
  onExploreClick,
  onResearchClick,
  reducedMotion,
}: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Canvas particle grid animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    // Create interactive molecular particles
    const particleCount = reducedMotion ? 25 : 55;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      pulseOffset: number;
    }> = [];

    const colors = ["#10b981", "#34d399", "#6ee7b7", "#059669"];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Draw particle connections (molecular matrix)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.25;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw and move particles
      particles.forEach((p) => {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Boundary bouncing
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        // Mouse attraction/repulsion subtle parallax
        const mdx = mousePos.x - p.x;
        const mdy = mousePos.y - p.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        let rx = p.x;
        let ry = p.y;

        if (mdist < 180 && !reducedMotion) {
          const force = (180 - mdist) / 180;
          rx -= (mdx / mdist) * force * 15;
          ry -= (mdy / mdist) * force * 15;
        }

        const currentRadius = p.radius + Math.sin(time + p.pulseOffset) * 0.6;

        ctx.beginPath();
        ctx.arc(rx, ry, Math.max(0.5, currentRadius), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = "#10b981";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion, mousePos]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-bio-grid bg-radial-bio"
    >
      {/* Background Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-70"
      />

      {/* Grid crosshair ambient elements */}
      <div className="absolute top-1/4 left-10 hidden xl:flex flex-col gap-2 font-mono text-[10px] text-emerald-400/50 pointer-events-none border-l border-emerald-500/20 pl-3">
        <span>LAT: 42.3601° N</span>
        <span>LON: 71.0589° W</span>
        <span>SEQ_ID: #79F-GEN2</span>
        <span>AFFINITY: 0.04nM</span>
      </div>

      <div className="absolute bottom-1/4 right-10 hidden xl:flex flex-col gap-2 font-mono text-[10px] text-emerald-400/50 pointer-events-none border-r border-emerald-500/20 pr-3 text-right">
        <span>SYNTHESIS: 99.8%</span>
        <span>CRISPR: ACTIVE</span>
        <span>MULTI_OMIC: IN_SILICO</span>
        <span>STATUS: NOMINAL</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Metadata Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono backdrop-blur-md"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span>SYNTHETIC GENOMICS PLATFORM 2026</span>
              <span className="text-emerald-500/50">|</span>
              <span className="text-emerald-400/80 font-semibold">DE NOVO DESIGN</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold text-slate-100 tracking-tight leading-[1.08]">
                Engineering Life <br />
                <span className="bg-gradient-to-r from-emerald-300 via-mint-300 to-teal-400 bg-clip-text text-transparent">
                  For What Comes Next.
                </span>
              </h1>
            </motion.div>

            {/* Subhead Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal"
            >
              {BIOTECH_DATA.company.heroSubhead}
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={onExploreClick}
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 text-emerald-950 font-bold text-sm tracking-wide shadow-xl shadow-emerald-500/25 hover:shadow-emerald-400/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none"
              >
                <span>Explore Our Science</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onResearchClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-200 font-medium text-sm hover:bg-emerald-900/40 hover:border-emerald-400/50 backdrop-blur-md transition-all duration-300 focus:outline-none"
              >
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Discover Our Research</span>
              </button>
            </motion.div>

            {/* Scientific Stats Summary Pill Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-6 border-t border-emerald-500/15 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-300">14+</div>
                <div className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Pipelines</div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-300">48M+</div>
                <div className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Data Points</div>
              </div>
              <div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-300">96.8%</div>
                <div className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Precision</div>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual Element */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-full max-w-md aspect-square rounded-3xl glass-panel p-6 border border-emerald-500/30 flex flex-col justify-between overflow-hidden shadow-2xl shadow-emerald-950/50"
            >
              {/* Decorative SVG DNA Helix Geometry */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <svg viewBox="0 0 200 200" className="w-full h-full animate-bio-pulse">
                  <defs>
                    <linearGradient id="helixGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="url(#helixGrad)" strokeWidth="1.5" opacity="0.6" />
                  <circle cx="100" cy="100" r="35" fill="none" stroke="rgba(52, 211, 153, 0.4)" strokeWidth="1" />
                  {/* Rotating orbital nodes */}
                  <g>
                    <circle cx="100" cy="15" r="4" fill="#34d399" />
                    <circle cx="100" cy="185" r="4" fill="#10b981" />
                    <line x1="100" y1="15" x2="100" y2="185" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                  </g>
                  <g transform="rotate(45 100 100)">
                    <circle cx="100" cy="40" r="3" fill="#a7f3d0" />
                    <circle cx="100" cy="160" r="3" fill="#059669" />
                    <line x1="100" y1="40" x2="100" y2="160" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" />
                  </g>
                  <g transform="rotate(90 100 100)">
                    <circle cx="100" cy="25" r="3.5" fill="#34d399" />
                    <circle cx="100" cy="175" r="3.5" fill="#10b981" />
                  </g>
                </svg>
              </div>

              {/* Floating Metadata Badges Inside Hero Card */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/30 px-3 py-1.5 rounded-xl font-mono text-[11px] text-emerald-300">
                  <Dna className="w-3.5 h-3.5 text-emerald-400" />
                  <span>TARGET_LNP_v8</span>
                </div>
                <span className="font-mono text-[10px] text-emerald-400/70 bg-emerald-950/50 px-2 py-1 rounded border border-emerald-500/20">
                  LIVE_FEED
                </span>
              </div>

              {/* Central Visual Content */}
              <div className="relative z-10 my-auto text-center space-y-3">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-emerald-500/20 to-teal-400/30 border border-emerald-400/40 flex items-center justify-center relative shadow-lg shadow-emerald-500/30">
                  <Sparkles className="w-8 h-8 text-emerald-300 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-sans font-bold text-emerald-100">
                    Synthetic Enzyme Switch #49
                  </div>
                  <div className="text-xs font-mono text-emerald-400/80">
                    Kinetics: 4,200 ops/sec | RMSD: 0.84Å
                  </div>
                </div>
              </div>

              {/* Bottom Real-time Telemetry Bar */}
              <div className="relative z-10 bg-emerald-950/90 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-between text-[11px] font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <Binary className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Binding Energy: -14.2 kcal/mol</span>
                </div>
                <span className="text-emerald-400 font-semibold">VALIDATED</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer text-emerald-400/70 hover:text-emerald-300"
        onClick={onExploreClick}
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll To Explore</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
