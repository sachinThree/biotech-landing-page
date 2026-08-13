"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Technology from "@/components/Technology";
import MolecularVisualization from "@/components/MolecularVisualization";
import Capabilities from "@/components/Capabilities";
import Impact from "@/components/Impact";
import Research from "@/components/Research";
import FinalCTA from "@/components/FinalCTA";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#030806] text-slate-100 selection:bg-emerald-500 selection:text-emerald-950">
      {/* Sticky Blurred Navigation Bar */}
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        reducedMotion={reducedMotion}
        setReducedMotion={setReducedMotion}
      />

      {/* 1. Hero Section */}
      <Hero
        onExploreClick={() => scrollToSection("technology")}
        onResearchClick={() => scrollToSection("research")}
        reducedMotion={reducedMotion}
      />

      {/* 2. Philosophy & Innovation Section */}
      <About />

      {/* 3. Core Technology Platforms Section */}
      <Technology />

      {/* 4. Interactive Molecular Visualization (Standout Feature) */}
      <MolecularVisualization reducedMotion={reducedMotion} />

      {/* 5. Capabilities & Lifecycle Section */}
      <Capabilities />

      {/* 6. Impact & Quantitative Statistics Section */}
      <Impact />

      {/* 7. Research Publications Section */}
      <Research />

      {/* 8. Final CTA Section */}
      <FinalCTA onOpenContact={() => setContactOpen(true)} />

      {/* Interactive Contact & Partnership Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}
