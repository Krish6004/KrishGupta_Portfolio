"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GitFork, Eye, Star, Search, ShieldAlert, ArrowLeft, ArrowUpRight, Code, Calendar, Users, Award, Activity, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolioConfig";

interface Repo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
}

interface GithubDashboardData {
  username: string;
  publicRepos: number;
  followers: number;
  following: number;
  bio: string;
  avatarUrl: string;
}

export default function DashboardPage() {
  const [gitUser, setGitUser] = useState<GithubDashboardData | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  // Load API statistics in background
  useEffect(() => {
    // 1. Fetch GitHub user
    fetch("/api/github")
      .then((res) => res.json())
      .then((data) => {
        setGitUser({
          username: data.username,
          publicRepos: data.publicRepos,
          followers: data.followers,
          following: data.following,
          bio: data.bio,
          avatarUrl: data.avatarUrl,
        });
      })
      .catch((err) => console.error("Error loading user dashboard:", err));

    // Pinned repositories list matching portfolio projects
    setRepos([
      {
        name: "DocMind-AI",
        description: "Production-ready RAG platform with multi-format ingestion, Dense + BM25 + RRF hybrid retrieval, and Gemini API source citations.",
        stars: 6,
        forks: 2,
        language: "Python",
        url: `https://github.com/${portfolioConfig.github.username}`,
      },
      {
        name: "Know-Your-Market",
        description: "Financial market intelligence system using EvolveGCN, PCMCI+, change point detection, and LLM risk explanations.",
        stars: 5,
        forks: 1,
        language: "Python",
        url: `https://github.com/${portfolioConfig.github.username}`,
      },
      {
        name: "ShareBox",
        description: "Secure cloud file-sharing platform with JWT authentication, Cloudinary CDN, QR sharing, and analytics dashboard.",
        stars: 4,
        forks: 2,
        language: "JavaScript",
        url: `https://github.com/${portfolioConfig.github.username}`,
      },
      {
        name: "Coastal-Guardian",
        description: "AI-powered marine pollution detection platform using CLIP, CNN, FastAPI, and interactive geo-tagged maps.",
        stars: 5,
        forks: 1,
        language: "Python",
        url: `https://github.com/${portfolioConfig.github.username}`,
      },
      {
        name: "Smart-Attendance-System",
        description: "Face recognition attendance portal using OpenCV, Face Recognition, Flask, MTCNN, FaceNet, and MediaPipe liveness checks.",
        stars: 5,
        forks: 2,
        language: "Python",
        url: `https://github.com/${portfolioConfig.github.username}`,
      },
    ]);
  }, []);

  // Filter repositories based on search field
  const filteredRepos = repos.filter(
    (repo) =>
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.language.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Generate simulated GitHub contribution list blocks (52 weeks * 7 days = 364 coordinates)
  const renderContributionGraph = () => {
    const blocks = [];
    const seed = [0, 1, 0, 2, 0, 3, 4, 1, 0, 2, 1, 0, 3, 1, 2, 0, 0, 1];
    
    for (let i = 0; i < 280; i++) {
      // Pick random weight color states (0: empty, 1: light green, 2: medium green, 3: bold green)
      const weight = seed[(i + indexSeedOffset(i)) % seed.length];
      let bg = "bg-white/[0.04]";
      if (weight === 1) bg = "bg-emerald-950";
      if (weight === 2) bg = "bg-emerald-800";
      if (weight === 3) bg = "bg-emerald-600";
      if (weight === 4) bg = "bg-accent-green";

      blocks.push(
        <div
          key={i}
          className={`h-2 w-2 rounded-sm ${bg} transition-colors duration-300 hover:scale-125 hover:border hover:border-white/20`}
          title={`Day ${i + 1}: Commits mapped`}
        />
      );
    }
    return blocks;
  };

  // Helper index offset
  const indexSeedOffset = (i: number) => {
    return Math.floor(Math.sin(i) * 5) + 5;
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 py-24 md:px-12 select-none relative">
      {/* HUD scanline effect */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.05]" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Navbar details */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <div className="flex items-center space-x-3 text-left">
            <button
              onClick={() => router.push("/")}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="inline-flex items-center space-x-2 font-mono text-[9px] text-accent-cyan uppercase tracking-widest">
                <span>sys.diagnostics_centre</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Analytics Dashboard
              </h1>
            </div>
          </div>
          
          <div className="font-mono text-[9px] text-neutral-500 uppercase">
            SYNC_INTERVAL: 1H
          </div>
        </div>

        {/* Dynamic User summary headers */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="glass-card rounded-xl p-5 flex items-center space-x-4 border-l-4 border-accent-cyan">
            <Users className="h-8 w-8 text-accent-cyan shrink-0" />
            <div className="text-left">
              <span className="text-xs text-neutral-500 font-mono block">GITHUB FOLLOWERS</span>
              <span className="text-xl font-bold">{gitUser?.followers ?? 8}</span>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 flex items-center space-x-4 border-l-4 border-accent-green">
            <Activity className="h-8 w-8 text-accent-green shrink-0 animate-pulse" />
            <div className="text-left">
              <span className="text-xs text-neutral-500 font-mono block">SYSTEM STATUS</span>
              <span className="text-xl font-bold flex items-center">
                <span className="h-2 w-2 rounded-full bg-accent-green mr-2 shadow-[0_0_6px_#00ff94]" />
                Open to Internships
              </span>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 flex items-center space-x-4 border-l-4 border-accent-cyan">
            <Code className="h-8 w-8 text-accent-cyan shrink-0" />
            <div className="text-left">
              <span className="text-xs text-neutral-500 font-mono block">PROJECTS BUILT</span>
              <span className="text-xl font-bold">8 Completed</span>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 flex items-center space-x-4 border-l-4 border-amber-500">
            <Award className="h-8 w-8 text-amber-500 shrink-0" />
            <div className="text-left">
              <span className="text-xs text-neutral-500 font-mono block">ACADEMIC GP INDEX</span>
              <span className="text-xl font-bold">8.55 / 10 CGPA</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Column Left: GitHub grids & projects */}
          <div className="lg:col-span-8 space-y-8">
            {/* GitHub Commits Grid Card */}
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/5 pb-3.5">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4.5 w-4.5 text-accent-green" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
                    GitHub Commit Contributions
                  </h3>
                </div>
                <span className="font-mono text-[9px] text-neutral-500">USER: KRISH6004</span>
              </div>

              {/* Commits calendar squares grid */}
              <div className="flex flex-wrap gap-1 items-center justify-center p-2 rounded-xl bg-black/20 border border-white/5">
                {renderContributionGraph()}
              </div>

              <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500 pt-2 px-1">
                <span>Less active</span>
                <div className="flex space-x-1 items-center">
                  <div className="h-2 w-2 rounded-sm bg-white/[0.04]" />
                  <div className="h-2 w-2 rounded-sm bg-emerald-950" />
                  <div className="h-2 w-2 rounded-sm bg-emerald-800" />
                  <div className="h-2 w-2 rounded-sm bg-emerald-600" />
                  <div className="h-2 w-2 rounded-sm bg-accent-green" />
                </div>
                <span>More active</span>
              </div>
            </div>

            {/* Repositories Search widget panel */}
            <div className="glass-panel rounded-2xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-left">
                  Pinned Repositories List
                </h3>

                {/* Local search field */}
                <div className="relative flex items-center max-w-[240px] w-full">
                  <Search className="absolute left-2.5 h-3.5 w-3.5 text-neutral-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search repos..."
                    className="w-full rounded-lg bg-white/5 border border-white/5 pl-8 pr-3 py-1.5 font-mono text-[10px] text-white focus:outline-none focus:border-accent-cyan/30"
                  />
                </div>
              </div>

              {/* Repos list */}
              <div className="space-y-4">
                {filteredRepos.length > 0 ? (
                  filteredRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-card block p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/5 hover:border-accent-cyan/25 transition text-left"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-sm font-bold text-white flex items-center hover:underline">
                          {repo.name}
                          <ArrowUpRight className="h-3 w-3 text-neutral-500 ml-1" />
                        </span>
                        
                        <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[9px] text-accent-cyan border border-white/5">
                          {repo.language}
                        </span>
                      </div>
                      
                      <p className="mt-2 text-xs text-neutral-400 leading-normal">
                        {repo.description}
                      </p>

                      <div className="mt-3 flex space-x-4 font-mono text-[10px] text-neutral-500">
                        <span className="flex items-center"><Star className="h-3.5 w-3.5 mr-1 text-amber-500" /> {repo.stars} stars</span>
                        <span className="flex items-center"><GitFork className="h-3.5 w-3.5 mr-1" /> {repo.forks} forks</span>
                      </div>
                    </a>
                  ))
                ) : (
                  <p className="text-center font-mono text-[10px] text-neutral-600 py-6">No matching repository cards.</p>
                )}
              </div>
            </div>
          </div>

          {/* Column Right: Language bar chart & submissions */}
          <div className="lg:col-span-4 space-y-8">
            {/* Custom SVG Language ratio panel */}
            <div className="glass-panel rounded-2xl p-6 space-y-5 text-left">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider border-b border-white/5 pb-3.5">
                Language Ratios Map
              </h3>
              
              <div className="space-y-4.5">
                {[
                  { lang: "Python", pct: 45, color: "bg-accent-cyan" },
                  { lang: "TypeScript / JS", pct: 35, color: "bg-accent-purple" },
                  { lang: "C++", pct: 12, color: "bg-accent-green" },
                  { lang: "Java", pct: 8, color: "bg-amber-500" },
                ].map((item) => (
                  <div key={item.lang} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-neutral-400">
                      <span>{item.lang}</span>
                      <span className="text-white font-bold">{item.pct}%</span>
                    </div>
                    {/* SVG/HTML horizontal progress scale */}
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent System Logs widget */}
            <div className="glass-panel rounded-2xl p-6 space-y-5 text-left">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider border-b border-white/5 pb-3.5">
                Recent System Log Feed
              </h3>

              <div className="space-y-3.5 font-mono text-xs text-neutral-400">
                {[
                  { title: "Refined System Metrics data layer", type: "system", date: "Just now" },
                  { title: "Established API Gateway caching", type: "network", date: "10 mins ago" },
                  { title: "Updated portfolio config parameters", type: "config", date: "1 hour ago" },
                  { title: "Configured CORS and rate limits", type: "security", date: "1 day ago" },
                  { title: "Deployed Next.js application build", type: "deploy", date: "2 days ago" },
                ].map((log, index) => (
                  <div key={index} className="flex items-start justify-between border-b border-white/5 pb-2.5 last:border-0 last:pb-0">
                    <div>
                      <p className="text-white truncate max-w-[200px]" title={log.title}>{log.title}</p>
                      <span className={`text-[9px] uppercase font-semibold ${
                        log.type === "system" || log.type === "deploy" ? "text-accent-green" : "text-accent-cyan"
                      }`}>
                        {log.type}
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-600 shrink-0">{log.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
