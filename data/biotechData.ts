export interface ResearchArea {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  metrics: string;
  applications: string[];
  svgType: "enzyme" | "cell" | "nanoparticle" | "ai";
}

export interface CapabilityStep {
  step: string;
  title: string;
  description: string;
  timeline: string;
  output: string;
  details: string[];
}

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
  badge: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  journal: string;
  abstract: string;
  doi: string;
  tags: string[];
}

export const BIOTECH_DATA = {
  company: {
    name: "Aetheris BioWorks",
    tagline: "Programmable Synthetic Biology & Precision Molecular Design",
    heroHeadline: "Engineering Life\nFor What Comes Next.",
    heroSubhead: "We fuse computational protein design, autonomous cell circuit synthesis, and precision targeted delivery to build next-generation biological therapies.",
    aboutStatement: "We translate biological complexity into measurable possibilities.",
    aboutDescription: "By combining multi-omic sequence intelligence with high-throughput synthetic genome editing, Aetheris BioWorks bypasses traditional drug discovery bottlenecks. We design living biological systems with deterministic logic, turning complex disease vectors into predictable targets.",
  },
  
  researchAreas: [
    {
      id: "molecular-engineering",
      number: "01",
      title: "Molecular Engineering",
      tagline: "Programmable Enzyme Architecture",
      description: "Atomic-scale enzyme redesign and artificial catalyst synthesis configured to selectively alter metabolic pathways with sub-nanometer specificity.",
      metrics: "99.8% Substrate Affinity",
      applications: ["Allosteric Enzyme Design", "Non-Canonical Amino Acids", "Catalytic Bio-Switches"],
      svgType: "enzyme",
    },
    {
      id: "cellular-intelligence",
      number: "02",
      title: "Cellular Intelligence",
      tagline: "Autonomous Genetic Circuits",
      description: "De novo synthetic gene logic gates integrated directly into cell chassis for microenvironment sensing, payload synthesis, and immune modulation.",
      metrics: "4-Input Logic Multiplexing",
      applications: ["NOR/NAND Gene Circuitry", "Sensing Micro-Reporters", "CAR Cell Reprogramming"],
      svgType: "cell",
    },
    {
      id: "precision-therapeutics",
      number: "03",
      title: "Precision Therapeutics",
      tagline: "Targeted Bio-Nanostructures",
      description: "Organ-homing lipid nanoparticles and biomimetic membrane vesicles engineered for cell-surface receptor binding and intracellular delivery.",
      metrics: ">85% Tissue Tropism",
      applications: ["LNP Targeted Delivery", "mRNA Structural Vectors", "Extracellular Vesicle Engineering"],
      svgType: "nanoparticle",
    },
    {
      id: "computational-biology",
      number: "04",
      title: "Computational Biology",
      tagline: "AI-Driven Protein Folding",
      description: "Generative transformer models trained on billions of metagenomic sequences to predict tertiary protein structures and binding kinetics in real time.",
      metrics: "1.2Å RMSD Structural Precision",
      applications: ["De Novo Protein Generation", "Binding Affinity Docking", "Multi-Omic Pathway Flux"],
      svgType: "ai",
    },
  ] as ResearchArea[],

  capabilities: [
    {
      step: "01",
      title: "Discover",
      description: "Metagenomic database mining and generative computational screening to identify ultra-high binding affinity molecular candidates.",
      timeline: "Phase I (Weeks 1-3)",
      output: "Candidate Sequence Matrix",
      details: ["Deep transformer sequence modeling", "Binding pocket energy landscape mapping", "In-silico cross-reactivity screening"],
    },
    {
      step: "02",
      title: "Engineer",
      description: "High-throughput robotic assembly of synthetic DNA constructs and microfluidic cell chassis transfection.",
      timeline: "Phase II (Weeks 4-7)",
      output: "Synthesized Cell Line Arrays",
      details: ["Automated acoustic liquid handling", "Multiplexed CRISPR genome insertion", "Direct-read enzyme kinetics assays"],
    },
    {
      step: "03",
      title: "Validate",
      description: "Organ-on-a-chip microfluidic testing, structural cryo-EM imaging, and multi-omic single-cell transcriptomic readout.",
      timeline: "Phase III (Weeks 8-11)",
      output: "Multi-Omic Efficacy Profile",
      details: ["Cryo-EM 3D density map validation", "Single-cell RNA-seq pathway profiling", "Off-target safety toxicity screening"],
    },
    {
      step: "04",
      title: "Scale",
      description: "Process bio-analytics, bioreactor scale-up synthesis, and cGMP-compliant biological payload manufacturing.",
      timeline: "Phase IV (Weeks 12+)",
      output: "Clinical-Grade Batch Production",
      details: ["Continuous perfusion bioreactor optimization", "Mass-spec purity verification", "Automated vialing and cryo-storage"],
    },
  ] as CapabilityStep[],

  metrics: [
    {
      id: "programs",
      value: 14,
      suffix: "+",
      label: "Active Research Programs",
      description: "In-house preclinical pipelines spanning oncology, auto-immunity, and rare genetic disorders.",
      badge: "Pipeline",
    },
    {
      id: "datapoints",
      value: 48,
      suffix: "M+",
      label: "Biological Data Points",
      description: "High-fidelity single-cell sequence profiles synthesized across our computational protein engine.",
      badge: "Database",
    },
    {
      id: "collaborations",
      value: 27,
      suffix: "",
      label: "Global Collaborations",
      description: "Strategic partnerships with leading academic research institutions and biopharmaceutical leaders.",
      badge: "Network",
    },
    {
      id: "accuracy",
      value: 96.8,
      suffix: "%",
      label: "Process Precision",
      description: "In-silico protein structure prediction accuracy verified via Cryo-EM structural resolution.",
      badge: "Fidelity",
    },
  ] as MetricItem[],

  papers: [
    {
      id: "paper-1",
      title: "De Novo Design of Allosteric Enzyme Switches for Conditional Cellular Sensing",
      category: "Protein Engineering",
      date: "August 2026",
      readTime: "8 min read",
      journal: "Nature Biotechnology (Preprint)",
      abstract: "We report a generalized computational framework for engineering allosteric enzyme switches that undergo conformational activation upon binding specific metabolic intracellular ligands. Cryo-EM reconstruction confirms sub-angstrom conformational fidelity.",
      doi: "10.1038/s41587-026-00912-x",
      tags: ["Computational Design", "Enzyme Kinetics", "Cryo-EM"],
    },
    {
      id: "paper-2",
      title: "Targeted Lipid Nanoparticle Vectors Overcoming Endosomal Trapping in Lymphoid Tissue",
      category: "Precision Therapeutics",
      date: "July 2026",
      readTime: "12 min read",
      journal: "Cell Chemical Biology",
      abstract: "By modulating the surface ionizable lipid ratios with biomimetic peptide ligands, we achieved an 8-fold increase in cytosolic mRNA release efficiency within primary human T-lymphocytes compared to standard LNP formulations.",
      doi: "10.1016/j.chembiol.2026.06.015",
      tags: ["LNP Therapeutics", "Drug Delivery", "Immunology"],
    },
    {
      id: "paper-3",
      title: "High-Throughput Cell Circuit Assembly Using Programmable Microfluidic Acoustic Matrix",
      category: "Synthetic Genomics",
      date: "May 2026",
      readTime: "10 min read",
      journal: "Science Translational Medicine",
      abstract: "Demonstration of an automated acoustic liquid handling platform capable of constructing 1,024 multi-gene synthetic circuits in a single 24-hour run with >99.2% sequence accuracy.",
      doi: "10.1126/scitranslmed.abd8821",
      tags: ["Microfluidics", "CRISPR-Cas", "Gene Circuits"],
    },
  ] as ResearchPaper[],

  visualizationNodes: [
    { id: "node-1", name: "AETH-Enzyme Alpha", type: "Synthetic Enzyme", status: "Active Catalyst", bindingAffinity: "0.12 nM", fluxRate: "4,200 ops/s", details: "Redesigned catalytic triad optimizing ATP consumption rate by 340%.", x: 22, y: 32 },
    { id: "node-2", name: "Logic Gate NOR-7", type: "Gene Circuit", status: "Stable State", bindingAffinity: "0.85 nM", fluxRate: "1,850 ops/s", details: "Dual-promoter circuit responding strictly to intracellular pH drops below 6.5.", x: 50, y: 22 },
    { id: "node-3", name: "LNP Tropism Core", type: "Delivery Vector", status: "Target Homing", bindingAffinity: "0.04 nM", fluxRate: "8,900 ops/s", details: "High-density ligand functionalization targeting liver macrophage receptors.", x: 78, y: 35 },
    { id: "node-4", name: "Multi-Omic Engine", type: "AI Predictor", status: "In-Silico Run", bindingAffinity: "<0.01 nM", fluxRate: "120,000 ops/s", details: "Real-time energy landscape calculation across 50,000 amino acid permutations.", x: 35, y: 72 },
    { id: "node-5", name: "CRISPR Array V4", type: "Gene Editor", status: "Target Bound", bindingAffinity: "0.02 nM", fluxRate: "600 ops/s", details: "High-fidelity Cas12a variant engineered for zero off-target genomic cleavage.", x: 68, y: 72 },
  ],
};
