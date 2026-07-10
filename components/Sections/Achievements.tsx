"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { FolderCode, Trophy, Award, Landmark, Code, GitFork, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/portfolioConfig";

interface StatItem {
  id: string;
  name: string;
  value: number | null;
  error?: boolean;
  suffix?: string;
  icon: any;
  colorClass: string;
  glowColor: string;
}

// Subcomponent that animates counting from 0 to value when visible using requestAnimationFrame
function Counter({ value, duration = 1.5, suffix = "" }: { value: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (!inView) return;

    const startTime = performance.now();
    const totalMs = duration * 1000;
    let animationFrameId: number;

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / totalMs, 1);
      
      const currentValue = progress * value;
      setCount(currentValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(value);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrameId);
  }, [inView, value, duration]);

  const decimalStr = value.toString().split(".")[1];
  const decimalPlaces = decimalStr ? decimalStr.length : 0;
  const formattedCount = count.toFixed(decimalPlaces);

  return (
    <span ref={ref} className="font-mono text-2xl md:text-3xl font-extrabold text-white">
      {formattedCount}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  const [stats, setStats] = useState<StatItem[]>([
    {
      id: "projects",
      name: "Projects Built",
      value: 8,
      icon: FolderCode,
      colorClass: "text-accent-cyan",
      glowColor: "rgba(0, 245, 255, 0.25)",
    },
    {
      id: "hackathons",
      name: "Hackathons",
      value: 2,
      icon: Trophy,
      colorClass: "text-accent-green",
      glowColor: "rgba(0, 255, 148, 0.25)",
    },
    {
      id: "certificates",
      name: "Certifications",
      value: 4,
      icon: Award,
      colorClass: "text-accent-purple",
      glowColor: "rgba(124, 58, 237, 0.25)",
    },
    {
      id: "cgpa",
      name: "Current CGPA",
      value: portfolioConfig.metrics.cgpa,
      suffix: ` / ${portfolioConfig.metrics.cgpaMax}`,
      icon: Landmark,
      colorClass: "text-accent-cyan",
      glowColor: "rgba(0, 245, 255, 0.25)",
    },
    {
      id: "status",
      name: "STATUS",
      value: 0,
      icon: Activity,
      colorClass: "text-accent-green",
      glowColor: "rgba(0, 255, 148, 0.25)",
    },
    {
      id: "github",
      name: "GitHub Repos",
      value: null,
      icon: GitFork,
      colorClass: "text-accent-green",
      glowColor: "rgba(0, 255, 148, 0.25)",
    },
  ]);

  // Fetch live statistics in background
  useEffect(() => {
    // 1. Fetch GitHub
    fetch("/api/github")
      .then((res) => {
        if (!res.ok) throw new Error("GitHub request failed");
        return res.json();
      })
      .then((data) => {
        if (data.success && typeof data.publicRepos === "number") {
          setStats((prev) =>
            prev.map((stat) =>
              stat.id === "github" ? { ...stat, value: data.publicRepos, error: false } : stat
            )
          );
        } else {
          throw new Error("Invalid GitHub response");
        }
      })
      .catch((err) => {
        console.error("Error fetching live github count:", err);
        setStats((prev) =>
          prev.map((stat) =>
            stat.id === "github" ? { ...stat, error: true } : stat
          )
        );
      });
  }, []);

  return (
    <section id="achievements" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-accent-cyan uppercase tracking-widest mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span>sys.performance_metrics</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            System Metrics
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="interactive-card flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-white/[0.02] p-6 text-center shadow-lg relative group"
              >
                {/* Micro hover backglow */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 20px ${stat.glowColor}, 0 0 15px ${stat.glowColor}`
                  }}
                />

                <div 
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 ${stat.colorClass} mb-4`}
                >
                  <IconComponent className="h-5 w-5" />
                </div>

                <div className="flex flex-col items-center justify-center min-h-[4rem]">
                  {stat.id === "status" ? (
                    <div className="flex flex-col items-center justify-center space-y-1 bg-transparent py-1">
                      {/* Live flashing green dot with shadow glow */}
                      <div className="relative flex h-3 w-3 items-center justify-center mb-1">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-green shadow-[0_0_8px_#00ff94]" />
                      </div>
                      <span className="font-mono text-[10px] md:text-[11px] font-black text-white tracking-wider uppercase leading-tight">
                        Open To<br />Internships
                      </span>
                      <span className="text-[7.5px] uppercase font-mono tracking-widest text-accent-cyan font-bold">
                        AI / ML Engineer
                      </span>
                    </div>
                  ) : stat.error ? (
                    <span className="font-mono text-sm md:text-base font-bold text-red-500/80 leading-8">
                      Unavailable
                    </span>
                  ) : stat.value === null ? (
                    <div className="flex items-center justify-center space-x-1 h-8">
                      <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 animate-bounce [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 animate-bounce [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 animate-bounce" />
                    </div>
                  ) : (
                    <Counter value={stat.value} suffix={stat.suffix} />
                  )}
                  <span className="mt-2 text-[10px] uppercase font-mono tracking-wider text-neutral-500">
                    {stat.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
