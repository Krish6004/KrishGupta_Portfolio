"use client";

import React, { use } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/data/projectsData";
import { ArrowLeft, Globe, Terminal, FileCode, CheckCircle, BarChart3, Database, Award } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { motion } from "framer-motion";

export default function ProjectCaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();

  const project = projects.find((p) => p.id === resolvedParams.id);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#050816] text-white flex flex-col items-center justify-center font-mono">
        <ShieldAlert className="h-10 w-10 text-[#ff3366] animate-pulse mb-4" />
        <h1 className="text-sm font-bold">PROJECT_NOT_FOUND</h1>
        <button
          onClick={() => router.push("/")}
          className="mt-6 rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-xs hover:bg-white/10 transition"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 py-24 md:px-12 relative overflow-x-hidden select-text">
      {/* HUD scanline grid overlay */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.05]" />

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <div className="flex items-center space-x-3 text-left">
            <button
              onClick={() => router.push("/#projects")}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="inline-flex items-center space-x-2 font-mono text-[9px] text-accent-cyan uppercase tracking-widest">
                <span>sys.project_profile</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {project.name}
              </h1>
            </div>
          </div>
          
          <div className="font-mono text-[9px] text-accent-cyan uppercase bg-accent-cyan/5 border border-accent-cyan/15 rounded px-2.5 py-0.5">
            {project.category}
          </div>
        </div>

        {/* Hero banner mock visual placeholder */}
        <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden glass-panel flex flex-col items-center justify-center p-6 text-center border-accent-cyan/10">
          <div 
            className="absolute inset-0 opacity-[0.08]" 
            style={{
              backgroundImage: `radial-gradient(circle, #00F5FF 1.5px, transparent 1.5px)`,
              backgroundSize: "24px 24px"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/15 via-transparent to-accent-cyan/10" />
          
          <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-2 z-10">
            SYSTEM_INTEGRATION: ACTIVE
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide max-w-lg z-10">
            {project.shortDescription}
          </h2>
        </div>

        {/* Core content grid */}
        <div className="space-y-10 text-left">
          {/* Section: Problem vs Motivation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel rounded-xl p-6 space-y-3.5">
              <div className="flex items-center space-x-2 text-accent-purple border-b border-white/5 pb-2.5">
                <ShieldAlert className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  The Problem
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-neutral-400 font-sans">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 space-y-3.5">
              <div className="flex items-center space-x-2 text-accent-cyan border-b border-white/5 pb-2.5">
                <Terminal className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Motivation
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-neutral-400 font-sans">
                {project.caseStudy.motivation}
              </p>
            </div>
          </div>

          {/* Section: Research */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">
              Research & Strategy
            </h3>
            <p className="text-xs leading-relaxed text-neutral-400 font-sans">
              {project.caseStudy.research}
            </p>
          </div>

          {/* Section: Architecture Diagram */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">
              System Architecture Flow
            </h3>
            <pre className="p-4 rounded-xl bg-black/45 border border-white/5 text-neutral-300 font-mono text-[9px] sm:text-xs overflow-x-auto leading-relaxed">
              {project.caseStudy.architectureDiagram}
            </pre>
          </div>

          {/* Section: Folder structure & Database Schema */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel rounded-xl p-6 space-y-3.5">
              <div className="flex items-center space-x-2 text-accent-cyan border-b border-white/5 pb-2.5">
                <FileCode className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  File Directory Structure
                </h3>
              </div>
              <pre className="p-3 rounded-lg bg-black/30 border border-white/5 text-neutral-300 font-mono text-[10px] overflow-x-auto">
                {project.caseStudy.folderStructure}
              </pre>
            </div>

            <div className="glass-panel rounded-xl p-6 space-y-3.5">
              <div className="flex items-center space-x-2 text-accent-purple border-b border-white/5 pb-2.5">
                <Database className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Database Collections Schema
                </h3>
              </div>
              <pre className="p-3 rounded-lg bg-black/30 border border-white/5 text-neutral-300 font-mono text-[10px] overflow-x-auto">
                {project.caseStudy.databaseSchema}
              </pre>
            </div>
          </div>

          {/* Section: Challenges vs Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel rounded-xl p-6 space-y-3">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                Technical Challenges
              </h4>
              <p className="text-xs leading-relaxed text-neutral-400 font-sans">
                {project.caseStudy.challenges}
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 space-y-3">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent-green font-semibold">
                Implemented Solutions
              </h4>
              <p className="text-xs leading-relaxed text-neutral-400 font-sans">
                {project.caseStudy.solutions}
              </p>
            </div>
          </div>

          {/* Section: Performance Statistics */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
              <BarChart3 className="h-4.5 w-4.5 text-accent-cyan" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                Performance Benchmarks
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.caseStudy.performance.map((perf, i) => (
                <div key={i} className="rounded-lg bg-white/[0.01] border border-white/5 p-4 text-center">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-1">
                    {perf.metric}
                  </span>
                  <span className="text-sm font-bold text-accent-cyan font-mono">
                    {perf.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Timeline, Future improvements, lessons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card rounded-xl p-5 space-y-2">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">Timeline</h4>
              <p className="text-xs text-neutral-300">{project.caseStudy.timeline}</p>
            </div>
            
            <div className="glass-card rounded-xl p-5 space-y-2">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan">Future Enhancements</h4>
              <ul className="space-y-1.5 text-[11px] text-neutral-400 list-disc pl-4">
                {project.caseStudy.futureImprovements.map((val, idx) => <li key={idx}>{val}</li>)}
              </ul>
            </div>

            <div className="glass-card rounded-xl p-5 space-y-2">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent-purple">Lessons Learned</h4>
              <ul className="space-y-1.5 text-[11px] text-neutral-400 list-disc pl-4">
                {project.caseStudy.lessonsLearned.map((val, idx) => <li key={idx}>{val}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* Dynamic CTAs */}
        <div className="flex flex-wrap gap-4 pt-8 border-t border-white/5">
          <a
            href={project.demoUrl}
            className="flex items-center space-x-2 rounded-lg bg-accent-cyan px-6 py-3 font-mono text-xs font-semibold text-black hover:bg-white transition-all duration-300"
          >
            <Globe className="h-4 w-4" />
            <span>Launch Live App</span>
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 rounded-lg border border-white/10 bg-white/[0.02] px-6 py-3 font-mono text-xs text-white hover:bg-white/10 transition-all duration-300"
          >
            <GithubIcon className="h-4 w-4" />
            <span>View Repository Code</span>
          </a>
        </div>
      </div>
    </div>
  );
}

// Internal SVG Alert Icons
function ShieldAlert(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2c.57.14.76.62.76.97v7z" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}
