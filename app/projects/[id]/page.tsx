"use client";

import React, { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { projects } from "@/data/projectsData";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Terminal,
  FileCode,
  CheckCircle,
  BarChart3,
  Database,
  Layers,
  Sparkles,
  Cpu,
  TrendingUp,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

export default function ProjectCaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();

  const currentIndex = projects.findIndex((p) => p.id === resolvedParams.id);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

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

  const hasLiveDemo = Boolean(project.demoUrl && project.demoUrl !== "#");
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 py-24 md:px-12 relative overflow-x-hidden select-text">
      {/* HUD scanline grid overlay */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.05]" />

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        {/* Navigation & Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="flex items-center space-x-3 text-left">
            <button
              onClick={() => router.push("/#projects")}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
              aria-label="Back to projects"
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

          <div className="flex items-center gap-2">
            {hasLiveDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 font-mono text-[10px] text-accent-green uppercase bg-accent-green/10 border border-accent-green/25 rounded px-2.5 py-1 hover:bg-accent-green/20 transition"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-green animate-pulse" />
                <span>Live App</span>
              </a>
            )}
            <div className="font-mono text-[10px] text-accent-cyan uppercase bg-accent-cyan/5 border border-accent-cyan/15 rounded px-2.5 py-1">
              {project.category}
            </div>
          </div>
        </div>

        {/* Hero banner */}
        <div className="relative w-full rounded-2xl overflow-hidden glass-panel flex flex-col items-center justify-center p-8 md:p-10 text-center border-accent-cyan/10 space-y-5">
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: `radial-gradient(circle, #00F5FF 1.5px, transparent 1.5px)`,
              backgroundSize: "24px 24px",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/15 via-transparent to-accent-cyan/10" />

          <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest z-10">
            SYSTEM_INTEGRATION: {hasLiveDemo ? "DEPLOYED & LIVE" : "ACTIVE"}
          </span>
          <h2 className="text-lg md:text-xl font-bold text-white tracking-wide max-w-2xl z-10 leading-relaxed">
            {project.shortDescription}
          </h2>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 z-10 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-black/50 border border-accent-cyan/20 px-2.5 py-1 font-mono text-[10px] text-accent-cyan"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Quick CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 z-10 pt-2">
            {hasLiveDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 rounded-lg bg-accent-cyan px-4 py-2 font-mono text-xs font-semibold text-black hover:bg-white transition-all duration-300"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Launch Live App</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-white hover:bg-white/10 transition-all duration-300"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>View GitHub</span>
            </a>
          </div>
        </div>

        {/* Core content */}
        <div className="space-y-8 text-left">
          {/* Section: About Project & Tech Stack Overview */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-5">
            <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
              <Layers className="h-4.5 w-4.5 text-accent-cyan" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                About This Project
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-neutral-300 font-sans">
              {project.description}
            </p>
          </div>

          {/* Section: Key Features & Delivered Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel rounded-xl p-6 space-y-4">
              <div className="flex items-center space-x-2 text-accent-cyan border-b border-white/5 pb-2.5">
                <Cpu className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Key Features & Capabilities
                </h3>
              </div>
              <ul className="space-y-2.5">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs leading-relaxed text-neutral-300">
                    <CheckCircle className="h-3.5 w-3.5 text-accent-cyan shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-xl p-6 space-y-4">
              <div className="flex items-center space-x-2 text-accent-green border-b border-white/5 pb-2.5">
                <TrendingUp className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Solution & Key Outcomes
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-neutral-300 font-sans">
                {project.caseStudy.solution}
              </p>
              <ul className="space-y-2 pt-1 border-t border-white/5">
                {project.caseStudy.results.map((result, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs leading-relaxed text-neutral-400">
                    <Sparkles className="h-3.5 w-3.5 text-accent-green shrink-0 mt-0.5" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section: Problem vs Motivation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel rounded-xl p-6 space-y-3.5">
              <div className="flex items-center space-x-2 text-accent-purple border-b border-white/5 pb-2.5">
                <ShieldAlert className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  The Problem
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-neutral-300 font-sans">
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
              <p className="text-xs leading-relaxed text-neutral-300 font-sans">
                {project.caseStudy.motivation}
              </p>
            </div>
          </div>

          {/* Section: Research */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white border-b border-white/5 pb-3">
              Research & Engineering Strategy
            </h3>
            <p className="text-xs leading-relaxed text-neutral-300 font-sans">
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
              <pre className="p-3 rounded-lg bg-black/30 border border-white/5 text-neutral-300 font-mono text-[10px] overflow-x-auto leading-relaxed">
                {project.caseStudy.folderStructure}
              </pre>
            </div>

            <div className="glass-panel rounded-xl p-6 space-y-3.5">
              <div className="flex items-center space-x-2 text-accent-purple border-b border-white/5 pb-2.5">
                <Database className="h-4.5 w-4.5" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Database & Data Schema
                </h3>
              </div>
              <pre className="p-3 rounded-lg bg-black/30 border border-white/5 text-neutral-300 font-mono text-[10px] overflow-x-auto leading-relaxed">
                {project.caseStudy.databaseSchema}
              </pre>
            </div>
          </div>

          {/* Section: Challenges vs Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel rounded-xl p-6 space-y-3">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                Technical Challenges
              </h4>
              <p className="text-xs leading-relaxed text-neutral-300 font-sans">
                {project.caseStudy.challenges}
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 space-y-3">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent-green font-semibold">
                Implemented Solutions
              </h4>
              <p className="text-xs leading-relaxed text-neutral-300 font-sans">
                {project.caseStudy.solutions}
              </p>
            </div>
          </div>

          {/* Section: Performance Statistics */}
          <div className="glass-panel rounded-xl p-6 md:p-8 space-y-4">
            <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
              <BarChart3 className="h-4.5 w-4.5 text-accent-cyan" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                Architecture Highlights & Benchmarks
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.caseStudy.performance.map((perf, i) => (
                <div key={i} className="rounded-lg bg-white/[0.02] border border-white/5 p-4 text-center">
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
                {project.caseStudy.futureImprovements.map((val, idx) => (
                  <li key={idx}>{val}</li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-xl p-5 space-y-2">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent-purple">Lessons Learned</h4>
              <ul className="space-y-1.5 text-[11px] text-neutral-400 list-disc pl-4">
                {project.caseStudy.lessonsLearned.map((val, idx) => (
                  <li key={idx}>{val}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Dynamic CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-white/5">
          <div className="flex flex-wrap gap-4">
            {hasLiveDemo && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 rounded-lg bg-accent-cyan px-6 py-3 font-mono text-xs font-semibold text-black hover:bg-white transition-all duration-300"
              >
                <Globe className="h-4 w-4" />
                <span>Launch Live App</span>
              </a>
            )}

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

          {/* Prev / Next Project links */}
          <div className="flex items-center gap-3">
            {prevProject && (
              <Link
                href={`/projects/${prevProject.id}`}
                className="inline-flex items-center space-x-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-neutral-300 hover:text-white hover:bg-white/10 transition"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{prevProject.name}</span>
              </Link>
            )}
            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="inline-flex items-center space-x-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-neutral-300 hover:text-white hover:bg-white/10 transition"
              >
                <span>{nextProject.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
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
