"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, FileDown, CheckCircle, Activity, Target, Sparkles, BookOpen } from "lucide-react";

export default function AIStatusTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-close functionality: close after 5 seconds of inactivity when mouse leaves
  const startTimer = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 5000);
  };

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      className="fixed bottom-6 right-6 z-[90] font-mono select-none"
      onMouseEnter={clearTimer}
      onMouseLeave={() => {
        if (isOpen) startTimer();
      }}
    >
      {/* Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2.5 px-4 py-2.5 rounded-full border border-accent-cyan/30 bg-[#070b22]/85 backdrop-blur-xl shadow-[0_0_20px_rgba(0,245,255,0.15)] text-accent-cyan font-bold text-[10px] tracking-widest uppercase cursor-pointer hover:border-accent-cyan/60 hover:scale-105 transition-all duration-300 relative group"
        whileTap={{ scale: 0.95 }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
        </span>
        <span>AI Status</span>
        <span className="text-[8px] bg-accent-cyan/15 px-1.5 py-0.5 rounded text-white group-hover:bg-accent-cyan/25 transition">
          {isOpen ? "Close" : "Open"}
        </span>
      </motion.button>

      {/* Control Center Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="absolute bottom-14 right-0 w-80 bg-[#070b22]/90 border border-white/10 p-5 rounded-2xl backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden space-y-4 text-left"
          >
            {/* Background Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 via-transparent to-accent-purple/10 pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3 relative z-10">
              <div className="flex items-center space-x-2">
                <Terminal className="h-4 w-4 text-accent-cyan animate-pulse" />
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">
                  Krish AI OS
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-400 hover:text-white p-0.5 rounded hover:bg-white/5 transition"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Content Stats Grid */}
            <div className="space-y-3.5 text-[10px] text-neutral-400 relative z-10">
              {/* Status */}
              <div className="flex justify-between items-center bg-white/[0.02] border border-white/5 px-3 py-2 rounded-xl">
                <span>Status:</span>
                <span className="flex items-center text-accent-green font-bold uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-green mr-1.5 animate-pulse" />
                  Active
                </span>
              </div>

              {/* Mission */}
              <div className="space-y-1">
                <span className="text-neutral-500 uppercase tracking-widest text-[8px] flex items-center">
                  <Target className="h-3 w-3 mr-1 text-accent-purple" /> Current Mission
                </span>
                <p className="text-white font-semibold leading-relaxed bg-white/[0.01] px-2.5 py-1.5 rounded-lg border border-white/5">
                  Seeking AI/ML Internship
                </p>
              </div>

              {/* Focus */}
              <div className="space-y-1">
                <span className="text-neutral-500 uppercase tracking-widest text-[8px] flex items-center">
                  <Activity className="h-3 w-3 mr-1 text-accent-cyan" /> Current Focus
                </span>
                <p className="text-accent-cyan font-semibold leading-relaxed bg-white/[0.01] px-2.5 py-1.5 rounded-lg border border-white/5">
                  Applied AI Engineering
                </p>
              </div>

              {/* Latest Project */}
              <div className="space-y-1">
                <span className="text-neutral-500 uppercase tracking-widest text-[8px] flex items-center">
                  <Sparkles className="h-3 w-3 mr-1 text-accent-green" /> Latest Project
                </span>
                <p className="text-white font-semibold leading-relaxed bg-white/[0.01] px-2.5 py-1.5 rounded-lg border border-white/5">
                  AI Resume Screening
                </p>
              </div>

              {/* Currently Learning */}
              <div className="space-y-1">
                <span className="text-neutral-500 uppercase tracking-widest text-[8px] flex items-center">
                  <BookOpen className="h-3 w-3 mr-1 text-amber-500" /> Currently Learning
                </span>
                <div className="flex flex-wrap gap-1 bg-white/[0.01] p-2 rounded-lg border border-white/5">
                  {["Deep Learning", "Machine Learning", "Data Analytics"].map((item) => (
                    <span key={item} className="bg-white/5 border border-white/5 px-1.5 py-0.5 rounded text-[8px] text-neutral-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Connected APIs */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/5">
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 px-2.5 py-1.5 rounded-lg">
                  <span className="text-[8px] text-neutral-500 uppercase">GitHub</span>
                  <span className="text-accent-green font-bold text-[8px] flex items-center">
                    <CheckCircle className="h-2.5 w-2.5 mr-0.5" /> OK
                  </span>
                </div>
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 px-2.5 py-1.5 rounded-lg">
                  <span className="text-[8px] text-neutral-500 uppercase">System</span>
                  <span className="text-accent-green font-bold text-[8px] flex items-center">
                    <CheckCircle className="h-2.5 w-2.5 mr-0.5" /> OK
                  </span>
                </div>
              </div>
            </div>

            {/* Call To Action: Resume download */}
            <div className="pt-2 relative z-10">
              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-accent-cyan text-black hover:bg-white text-xs font-semibold tracking-wider transition-colors duration-300"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
