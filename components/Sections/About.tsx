"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BookOpen, Target, Sparkles, FileText, User } from "lucide-react";
import { motion } from "framer-motion";

interface GitHubData {
  avatarUrl: string;
  bio: string;
  name: string;
}

export default function About() {
  const [githubInfo, setGithubInfo] = useState<GitHubData | null>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setGithubInfo({
            avatarUrl: data.avatarUrl,
            bio: data.bio,
            name: data.name,
          });
        }
      })
      .catch((err) => console.error("Error fetching about data:", err));
  }, []);

  const defaultAvatar = "https://github.com/Krish6004.png";
  const avatarUrl = githubInfo?.avatarUrl || defaultAvatar;

  return (
    <section id="about" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-accent-cyan uppercase tracking-widest mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span>sys.about_profile</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Meet the Engineer
          </h2>
        </div>

        {/* Desktop grid layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Column 1: Profile picture card */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden glass-panel p-2 flex items-center justify-center border-accent-cyan/15 group"
            >
              {/* Profile Image container */}
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src={avatarUrl}
                  alt="Krish Gupta Profile"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized // github images
                  priority
                />
                {/* HUD frame overlays */}
                <div className="absolute inset-0 border border-white/5 rounded-xl pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-60" />
              </div>
              
              {/* Corner tech marks */}
              <div className="absolute top-4 left-4 h-3 w-3 border-t border-l border-accent-cyan/40" />
              <div className="absolute top-4 right-4 h-3 w-3 border-t border-r border-accent-cyan/40" />
              <div className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-accent-cyan/40" />
              <div className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-accent-cyan/40" />
            </motion.div>

            {/* Quick tag info */}
            <div className="mt-6 text-center space-y-1">
              <span className="font-mono text-xs text-accent-cyan">IP: 127.0.0.1</span>
              <p className="text-sm font-semibold text-white">{githubInfo?.name || "Krish Gupta"}</p>
              <p className="text-xs text-neutral-500">B.Tech CSE (AI) Student</p>
            </div>
          </div>

          {/* Column 2: Details logs and widgets */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Introduction Console */}
            <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-4">
              <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                <User className="h-4.5 w-4.5 text-accent-cyan" />
                <span className="font-mono text-xs text-white uppercase tracking-wider">
                  Engine.Terminal_Output
                </span>
              </div>
              <div className="font-mono text-xs text-neutral-400 space-y-3 leading-relaxed">
                <p>
                  <span className="text-accent-purple font-semibold">&gt;&nbsp;krish.getBio()</span>
                </p>
                <p className="text-white text-sm font-sans font-normal leading-relaxed">
                  "I build intelligent software that solves real-world problems through AI, Machine Learning, and modern web technologies. I enjoy bridging the gap between sophisticated backend algorithms and clean, responsive user interfaces."
                </p>
              </div>
            </div>

            {/* Structured details grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Education Widget */}
              <div className="glass-card rounded-xl p-5 space-y-3">
                <div className="flex items-center space-x-2 text-accent-cyan">
                  <BookOpen className="h-4.5 w-4.5" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    Education
                  </h3>
                </div>
                <div className="text-xs text-neutral-400 space-y-1.5">
                  <p className="text-white font-medium text-sm">B.Tech in Computer Science & Engineering (Artificial Intelligence)</p>
                  <p>KIET Group of Institutions (2024–2028)</p>
                  <p className="text-accent-cyan/90 font-mono">CGPA: 8.55 / 10</p>
                </div>
              </div>

              {/* Focus Widget */}
              <div className="glass-card rounded-xl p-5 space-y-3">
                <div className="flex items-center space-x-2 text-accent-purple">
                  <Target className="h-4.5 w-4.5" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    Current Focus
                  </h3>
                </div>
                <div className="text-xs text-neutral-400 space-y-1.5">
                  <p className="text-white font-medium text-sm">Applied AI Engineering</p>
                  <p>Focused on solving real-world problems through Machine Learning, Generative AI, intelligent automation, and scalable software systems.</p>
                  <p className="text-accent-purple/90 font-mono">Status: Open to Internships</p>
                </div>
              </div>

              {/* Interests Widget */}
              <div className="glass-card rounded-xl p-5 space-y-3">
                <div className="flex items-center space-x-2 text-accent-green">
                  <Sparkles className="h-4.5 w-4.5" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    Interests
                  </h3>
                </div>
                <div className="text-xs text-neutral-400 space-y-1.5">
                  <p className="text-white font-medium text-sm">Machine Learning & AI</p>
                  <p>Interested in Machine Learning, Deep Learning, Data Analytics, and building intelligent AI solutions.</p>
                  <p className="text-accent-green/90 font-mono">Passion: Real-World AI</p>
                </div>
              </div>
            </div>

            {/* Resume Call Action */}
            <div className="flex justify-start">
              <a
                href="/resume.pdf"
                download
                className="interactive-card flex items-center space-x-2.5 rounded-lg border border-accent-cyan/20 bg-accent-cyan/5 px-6 py-3.5 font-mono text-xs text-accent-cyan hover:bg-accent-cyan hover:text-black transition-all duration-300"
              >
                <FileText className="h-4 w-4" />
                <span>Download Professional Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
