"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, BookOpen, Building, Flame, Compass } from "lucide-react";
import { motion } from "framer-motion";

export default function NowPage() {
  const router = useRouter();
  const currentMonthYear = "July 2026";

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 py-24 md:px-12 select-none relative">
      {/* Scanline overlay */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.05]" />

      <div className="max-w-3xl mx-auto space-y-12">
        {/* Navigation title header */}
        <div className="flex items-center space-x-3 text-left border-b border-white/5 pb-6">
          <button
            onClick={() => router.push("/")}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          
          <div>
            <div className="inline-flex items-center space-x-2 font-mono text-[9px] text-accent-purple uppercase tracking-widest">
              <span>sys.active_snapshot</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              What I'm Doing Now
            </h1>
          </div>
        </div>

        {/* Introduction block */}
        <div className="space-y-4 text-left">
          <div className="inline-flex items-center space-x-2.5 rounded-lg border border-accent-cyan/15 bg-accent-cyan/5 px-3.5 py-1.5 font-mono text-xs text-accent-cyan">
            <Calendar className="h-4 w-4" />
            <span>Updated: {currentMonthYear}</span>
          </div>

          <p className="text-sm text-neutral-400 leading-relaxed font-sans">
            Inspired by Derek Sivers' <a href="https://nownownow.com/" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline font-semibold">/now</a> movement, this page details my current coordinates, learning trajectories, and active projects.
          </p>
        </div>

        {/* Content widgets list */}
        <div className="space-y-8 text-left">
          {/* Card 1: Building */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center space-x-3 text-accent-cyan">
              <Building className="h-5 w-5" />
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
                Active Building Projects
              </h3>
            </div>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li className="flex items-start space-x-2.5">
                <span className="text-accent-cyan font-mono font-bold shrink-0">&gt;</span>
                <span>Optimizing the <strong className="text-white">AI Resume screening system</strong>. Integrating Work experience duration parsing models and LLM candidate assessment pipelines.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-accent-cyan font-mono font-bold shrink-0">&gt;</span>
                <span>Structuring the <strong className="text-white">KRISH AI OS Version 2.0</strong> interface (this workspace!) to support custom command inputs, live API dashboards, and Markdown article feeds.</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Learning */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center space-x-3 text-accent-purple">
              <Flame className="h-5 w-5" />
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
                Current Learning Modules
              </h3>
            </div>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li className="flex items-start space-x-2.5">
                <span className="text-accent-purple font-mono font-bold shrink-0">&gt;</span>
                <span>Deepening knowledge in <strong className="text-white">Transformers & LLMs fine-tuning</strong>. Reading research papers regarding parameter-efficient adjustments (LoRA).</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-accent-purple font-mono font-bold shrink-0">&gt;</span>
                <span>Reviewing <strong className="text-white">Web Assembly (WASM)</strong>. Investigating compilation pipelines to run Scikit-Learn predictions directly on client threads.</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Reading */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center space-x-3 text-amber-500">
              <BookOpen className="h-5 w-5" />
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
                Reading Catalog
              </h3>
            </div>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li className="flex items-start space-x-2.5">
                <span className="text-amber-500 font-mono font-bold shrink-0">&gt;</span>
                <span><strong className="text-white">"Designing Data-Intensive Applications"</strong> by Martin Kleppmann. Focusing on coordinate synchronizations and message-brokered logs structures.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-amber-500 font-mono font-bold shrink-0">&gt;</span>
                <span><strong className="text-white">"Attention Is All You Need"</strong> Vaswani et al. (re-reading original paper logs).</span>
              </li>
            </ul>
          </div>

          {/* Card 4: Future Goals */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center space-x-3 text-accent-green">
              <Compass className="h-5 w-5" />
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
                Upcoming Targets (Q3 2026)
              </h3>
            </div>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li className="flex items-start space-x-2.5">
                <span className="text-accent-green font-mono font-bold shrink-0">&gt;</span>
                <span>Develop a lightweight vector search engine prototype using HNSW indexing natively in Python.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <span className="text-accent-green font-mono font-bold shrink-0">&gt;</span>
                <span>Secure a research internship position focusing on NLP applications or systems optimization.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
