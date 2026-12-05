"use client";

import React, { useState } from "react";
import { useCardInteraction } from "@/hooks/useCardInteraction";
import { skills, Skill } from "@/data/skillsData";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Briefcase, Award, ChevronDown } from "lucide-react";
import * as LucideIcons from "lucide-react";

// Dynamic details database mapping for expanded cards
const skillDetailsMap: Record<string, { years: string; projects: string[]; libraries?: string; fact: string }> = {
  "Python": {
    years: "3 Years",
    projects: ["DocMind AI", "Know Your Market", "Coastal Guardian", "Smart Attendance System"],
    libraries: "NumPy, Pandas, Scikit-Learn, PyTorch, FastAPI, OpenCV",
    fact: "My core language of choice. I use it for RAG pipelines, graph/causal ML, computer vision, and async REST servers."
  },
  "Data Analysis": {
    years: "2 Years",
    projects: ["Know Your Market", "Coastal Guardian"],
    libraries: "Pandas, NumPy, Matplotlib, Seaborn, SciPy",
    fact: "Experienced in exploratory data analysis (EDA), time-series diagnostics, and statistical inference."
  },
  "Data Engineering": {
    years: "2 Years",
    projects: ["DocMind AI Ingestion Pipeline", "Know Your Market Time-Series"],
    libraries: "SQLite, ETL pipelines, Vector/BM25 Indexing, Docker",
    fact: "Focused on building reliable document/data pipelines, optimizing schema indexes, and structuring retrieval workflows."
  },
  "Java": {
    years: "2 Years",
    projects: ["Android Application Demos", "Object Oriented Design Labs"],
    libraries: "Spring Core, Java Swing",
    fact: "Introduced me to clean multi-threaded application environments and enterprise coding principles."
  },
  "Machine Learning": {
    years: "2 Years",
    projects: ["Know Your Market", "Smart Attendance System"],
    libraries: "Scikit-Learn, XGBoost, PCMCI+, Change Point Detection",
    fact: "Fascinated by predictive and causal modeling. Experienced in cross-validating models, regime detection, and feature tuning."
  },
  "Deep Learning": {
    years: "1.5 Years",
    projects: ["Know Your Market (EvolveGCN)", "Coastal Guardian (CLIP + CNN)"],
    libraries: "PyTorch, Torchvision, CLIP, CNN layers",
    fact: "Applied temporal graph neural networks (EvolveGCN) and convolutional/multimodal vision models for real-world inference."
  },
  "Natural Language Processing": {
    years: "1.5 Years",
    projects: ["DocMind AI", "Know Your Market (LLM Narrator)"],
    libraries: "Gemini APIs, Dense Embeddings, BM25, RRF",
    fact: "Specialized in hybrid RAG pipelines (Dense + BM25 + RRF) and grounded LLM explanation systems with verifiable citations."
  },
  "Scikit-Learn": {
    years: "2 Years",
    projects: ["Know Your Market", "Smart Attendance System"],
    libraries: "GridSearchCV, Random Forests, SVMs",
    fact: "My go-to tool for training diagnostic pipelines and extracting feature rankings."
  },
  "PyTorch": {
    years: "1.5 Years",
    projects: ["Know Your Market (EvolveGCN)", "Coastal Guardian (CNN)"],
    libraries: "Autograd, DataLoader, Tensor manipulations",
    fact: "Fascinated by gradient descent controls and custom neural layers routing configurations."
  },
  "Next.js / React": {
    years: "2 Years",
    projects: ["DocMind AI", "ShareBox", "KRISH AI OS"],
    libraries: "App Router, React Hooks, Client State",
    fact: "Allows me to build high-performance Web apps with fast initial loads and fluid UI transitions."
  },
  "Tailwind CSS": {
    years: "2 Years",
    projects: ["DocMind AI", "ShareBox", "KRISH AI OS"],
    libraries: "Tailwind v4 theme configurations",
    fact: "Crucial for writing lightweight, responsive, and highly customized layouts without bloated style frameworks."
  },
  "Framer Motion / GSAP": {
    years: "2.5 Years",
    projects: ["KRISH AI OS", "ShareBox"],
    libraries: "AnimatePresence, Layout animations",
    fact: "Helps me make layouts feel native and alive through smooth compositor-only motion layers."
  },
  "Three.js / R3F": {
    years: "1 Year",
    projects: ["Holographic Neural Sphere (Hero Visual)"],
    libraries: "@react-three/fiber, @react-three/drei",
    fact: "Enables WebGL vector particles and interactive three-dimensional shapes to run smoothly in web viewports."
  },
  "FastAPI / Python backend": {
    years: "1.5 Years",
    projects: ["DocMind AI", "Coastal Guardian", "Smart Attendance System (Flask)"],
    libraries: "Pydantic models, Async event loops, Flask",
    fact: "Extremely fast API dispatch cycles, serving RAG and computer vision inference endpoints reliably."
  },
  "Node.js / Express": {
    years: "2 Years",
    projects: ["ShareBox Backend API"],
    libraries: "Express router, JWT Middleware, Cloudinary SDK",
    fact: "Great for building scalable REST backends, authentication guards, and cloud asset pipelines."
  },
  "SQL (MySQL / Postgres)": {
    years: "2 Years",
    projects: ["DocMind AI (SQLite)", "College Database Management Labs"],
    libraries: "Relational constraints, joins, indices, SQLite",
    fact: "Ensures ACID properties and structured lookups for document chunks, chat threads, and user metadata."
  },
  "MongoDB": {
    years: "2 Years",
    projects: ["ShareBox (File & Analytics Store)", "Smart Attendance System (Atlas log)"],
    libraries: "Mongoose models, Aggregation pipelines",
    fact: "Flexible document-based storage models that power fast metadata queries and analytics tracking."
  },
  "Git & GitHub": {
    years: "3 Years",
    projects: ["All active code repositories"],
    libraries: "Branch merges, SSH locks, conflict resolutions",
    fact: "Essential for secure codebase versions tracking, history audits, and local hooks deployment."
  },
  "Docker": {
    years: "1.5 Years",
    projects: ["Local API testing grids"],
    libraries: "Docker Compose, Container instances",
    fact: "Ensures reproducible environments between local debug runs and production servers."
  },
  "Firebase": {
    years: "2 Years",
    projects: ["Real-time Community Board client modules"],
    libraries: "Firebase Auth, Firestore listeners",
    fact: "Great for establishing instantaneous live channels and simple credentials logic."
  },
  "Vercel / Cloud Deployment": {
    years: "2 Years",
    projects: ["Portfolio production deployment hosting"],
    libraries: "Serverless edge routing, domains links",
    fact: "Enables continuous deployment pipelines directly from git push triggers, with fast edge content loads."
  }
};

function SkillIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[name] || LucideIcons.Code;
  return <IconComponent className={className} />;
}

function SkillCard({
  skill,
  isExpanded,
  onToggle,
}: {
  skill: Skill;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const cardRef = useCardInteraction();
  const details = skillDetailsMap[skill.name] || {
    years: "1.5 Years",
    projects: ["Portfolio Demos"],
    fact: "Highly interested in incorporating this tool in modular application environments.",
  };

  return (
    <div
      ref={cardRef}
      onClick={onToggle}
      className={`interactive-card relative overflow-hidden rounded-xl border p-6 text-left shadow-lg transition-all duration-300 ease-out cursor-pointer ${
        isExpanded ? "border-accent-cyan/30 bg-white/[0.04]" : "border-white/5 bg-white/[0.02]"
      }`}
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
    >
      {/* Background glow overlay */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(150px circle at var(--local-x, -1000px) var(--local-y, -1000px), ${skill.glowColor}, transparent 80%)`,
        }}
      />

      <div style={{ transform: "translateZ(20px)" }} className="space-y-4">
        {/* Header line info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10"
              style={{ boxShadow: `0 0 15px ${skill.glowColor}` }}
            >
              <SkillIcon name={skill.iconName} className="h-5 w-5 text-accent-cyan" />
            </div>
            <h3 className="font-sans text-sm font-semibold text-white tracking-wide">
              {skill.name}
            </h3>
          </div>
          
          <ChevronDown className={`h-4 w-4 text-neutral-500 transition-transform duration-300 ${
            isExpanded ? "rotate-180 text-accent-cyan" : ""
          }`} />
        </div>

        {/* Short Description */}
        <p className="text-xs leading-relaxed text-neutral-400">
          {skill.description}
        </p>

        {/* Click to expand details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden pt-4 border-t border-white/5 space-y-4 text-left"
            >
              {/* Detailed metrics */}
              <div className="grid grid-cols-2 gap-3 text-[10px] font-mono text-neutral-400">
                <div className="flex items-center space-x-1.5">
                  <Calendar className="h-3.5 w-3.5 text-accent-cyan shrink-0" />
                  <span>EXP: {details.years}</span>
                </div>
                {details.libraries && (
                  <div className="flex items-center space-x-1.5 truncate">
                    <Award className="h-3.5 w-3.5 text-accent-purple shrink-0" />
                    <span className="truncate" title={details.libraries}>CORE: {details.libraries}</span>
                  </div>
                )}
              </div>

              {/* Projects using this skill */}
              {details.projects.length > 0 && (
                <div className="space-y-1.5">
                  <h4 className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 flex items-center">
                    <Briefcase className="h-3 w-3 mr-1" /> Associated Projects:
                  </h4>
                  <ul className="space-y-1 pl-4 text-[10px] text-neutral-300 list-disc font-sans leading-normal">
                    {details.projects.map((proj, idx) => (
                      <li key={idx}>{proj}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Fact quote block */}
              <div className="rounded-lg bg-black/35 border border-white/5 p-3 space-y-1">
                <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-600 block">
                  Engineer_Notes.log
                </span>
                <p className="text-[10px] font-sans text-neutral-400 italic leading-relaxed">
                  &ldquo;{details.fact}&rdquo;
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!isExpanded && (
        <div className="absolute bottom-2 right-3 font-mono text-[8px] text-neutral-600 select-none uppercase">
          {skill.category}
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  const categories = [
    "All",
    "Programming",
    "AI",
    "Machine Learning",
    "Frontend",
    "Backend",
    "Database",
    "Cloud",
    "Tools",
  ] as const;

  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>("All");
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "All" || skill.category === activeCategory
  );

  const handleToggle = (skillName: string) => {
    if (expandedSkill === skillName) {
      setExpandedSkill(null);
    } else {
      setExpandedSkill(skillName);
    }
  };

  return (
    <section id="skills" className="relative py-24 scroll-mt-16 bg-white/[0.01] border-y border-white/[0.02]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-accent-purple uppercase tracking-widest mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-purple animate-pulse" />
            <span>sys.capabilities_index</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technical Skillset
          </h2>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap gap-1.5 border-b border-white/5 pb-6">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setExpandedSkill(null); // Reset expanded state on category change
                }}
                className={`rounded-lg px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? "bg-accent-purple text-white shadow-[0_0_12px_rgba(124,58,237,0.4)]"
                    : "border border-white/5 bg-white/[0.01] text-neutral-400 hover:border-white/10 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <SkillCard
                  skill={skill}
                  isExpanded={expandedSkill === skill.name}
                  onToggle={() => handleToggle(skill.name)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
