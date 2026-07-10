"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, Code2, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { useMagnetic } from "@/hooks/useMagnetic";

// Dynamically load R3F Canvas to bypass Server Side Rendering exceptions
const NeuralSphere = dynamic(() => import("./NeuralSphere"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[300px] w-[300px] items-center justify-center rounded-full border border-white/5 bg-white/[0.01] backdrop-blur-sm">
      <div className="h-8 w-8 animate-spin rounded-full border border-accent-cyan border-t-transparent" />
    </div>
  ),
});

const roles = [
  "Machine Learning Engineer",
  "AI Developer",
  "Problem Solver",
  "Full Stack Builder",
  "AI Enthusiast",
];

interface HeroProps {
  onAskAi: () => void;
}

export default function Hero({ onAskAi }: HeroProps) {
  const [roleText, setRoleText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 60;
    const delayBetweenWord = 2000;

    if (!isDeleting && roleText === currentFullText) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), delayBetweenWord);
    } else if (isDeleting && roleText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setRoleText((prev) =>
          isDeleting
            ? currentFullText.substring(0, prev.length - 1)
            : currentFullText.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const btn1Ref = useMagnetic(4.5);

  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] flex-col justify-center pt-28 pb-16 lg:min-h-screen"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
        {/* Left text column */}
        <div className="space-y-6 lg:col-span-7 text-left">
          {/* Internship Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center space-x-2 rounded-full border border-accent-green/20 bg-accent-green/5 px-3 py-1 font-mono text-[10px] tracking-wider text-accent-green"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-green"></span>
            </span>
            <span className="uppercase">Available for Internships</span>
          </motion.div>

          {/* Main Headings */}
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-mono text-xs tracking-[0.25em] text-accent-cyan uppercase"
            >
              System.Kernel.Welcome()
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-white"
            >
              KRISH GUPTA
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-green leading-normal">
                AI ENGINEER
              </span>
            </motion.h1>
          </div>

          {/* Dynamic typing role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center space-x-2 font-mono text-base md:text-lg text-neutral-300"
          >
            <Code2 className="h-5 w-5 text-accent-cyan" />
            <span>I am a</span>
            <span className="text-white font-semibold typing-cursor">
              {roleText}
            </span>
          </motion.div>

          {/* Core Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-xl text-sm md:text-base text-neutral-400 leading-relaxed"
          >
            Building intelligent applications using AI, Machine Learning, and modern software engineering to solve meaningful real-world problems. Specialized in predictive models and NLP setups.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <button
              ref={btn1Ref as any}
              onClick={() => scrollToSection("projects")}
              className="magnetic-button flex items-center space-x-2 rounded-lg bg-accent-cyan px-6 py-3 font-mono text-xs font-semibold text-black hover:bg-white transition-all duration-300"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </button>
          </motion.div>
        </div>

        {/* Right 3D Visual Column (AI CORE) */}
        <div className="flex justify-center lg:col-span-5 cursor-pointer" onClick={onAskAi} title="Click to trigger OS AI Assistant">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <NeuralSphere />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block">
        <motion.button
          onClick={() => scrollToSection("about")}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex flex-col items-center space-y-2 text-neutral-500 hover:text-accent-cyan transition duration-300 font-mono text-[10px] tracking-widest"
        >
          <span className="uppercase">SCROLL_DOWN</span>
          <ArrowDown className="h-4 w-4" />
        </motion.button>
      </div>
    </section>
  );
}
