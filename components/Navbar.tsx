"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dna, Menu, X, ArrowUpRight, Zap, ShieldCheck } from "lucide-react";
import { BIOTECH_DATA } from "@/data/biotechData";

interface NavbarProps {
  onOpenContact: () => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
}

export default function Navbar({
  onOpenContact,
  reducedMotion,
  setReducedMotion,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Technology", href: "#technology" },
    { name: "Visualization", href: "#visualization" },
    { name: "Capabilities", href: "#capabilities" },
    { name: "Impact", href: "#impact" },
    { name: "Research", href: "#research" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section intersection detection
      const sections = ["hero", "about", "technology", "visualization", "capabilities", "impact", "research"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#030806]/80 backdrop-blur-xl border-b border-emerald-500/15 shadow-2xl shadow-emerald-950/20"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#hero");
            }}
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-emerald-400 rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/80 border border-emerald-500/30 flex items-center justify-center relative overflow-hidden group-hover:border-emerald-400 transition-colors">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-radial-glow opacity-60"
              />
              <Dna className="w-5 h-5 text-emerald-400 relative z-10 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-tight text-emerald-50 group-hover:text-emerald-300 transition-colors">
                {BIOTECH_DATA.company.name}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest text-emerald-400/80 uppercase">
                  SYNTH_OS v4.2
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#07140f]/60 border border-emerald-500/15 rounded-full p-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 focus:outline-none ${
                    isActive
                      ? "text-emerald-300 font-semibold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-emerald-500/15 border border-emerald-500/30 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Accessibility Toggle */}
            <button
              onClick={() => setReducedMotion(!reducedMotion)}
              title={reducedMotion ? "Enable animations" : "Disable animations (Reduced Motion)"}
              className={`p-2 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 ${
                reducedMotion
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                  : "bg-emerald-950/30 border-emerald-500/20 text-emerald-400/80 hover:text-emerald-300 hover:border-emerald-500/40"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{reducedMotion ? "Motion: Off" : "Motion: On"}</span>
            </button>

            {/* CTA Button */}
            <button
              onClick={onOpenContact}
              className="relative inline-flex items-center justify-center px-5 py-2 overflow-hidden rounded-full font-medium text-xs tracking-wide text-emerald-950 bg-gradient-to-r from-emerald-400 to-mint-400 hover:from-emerald-300 hover:to-teal-300 shadow-lg shadow-emerald-500/20 transition-all transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              <span className="flex items-center gap-1.5 font-bold">
                Partner With Us
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/60 transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#030806]/95 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between md:hidden border-b border-emerald-500/20"
          >
            <div className="space-y-4">
              <div className="font-mono text-xs text-emerald-400/70 tracking-widest uppercase border-b border-emerald-500/10 pb-2">
                // System Navigation
              </div>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <button
                      key={link.name}
                      onClick={() => scrollTo(link.href)}
                      className={`flex items-center justify-between p-3 rounded-xl text-left font-medium transition-all ${
                        isActive
                          ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold"
                          : "text-slate-300 hover:bg-emerald-950/40"
                      }`}
                    >
                      <span className="text-base">{link.name}</span>
                      <Zap className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-slate-600"}`} />
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-emerald-500/15">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">Reduced Motion</span>
                <button
                  onClick={() => setReducedMotion(!reducedMotion)}
                  className={`px-3 py-1 rounded-full text-xs font-mono border ${
                    reducedMotion
                      ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                      : "bg-emerald-950 border-emerald-500/30 text-emerald-400"
                  }`}
                >
                  {reducedMotion ? "Disabled" : "Enabled"}
                </button>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-3 rounded-xl font-bold text-sm text-emerald-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
