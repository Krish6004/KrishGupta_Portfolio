"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [bootDone, setBootDone] = useState(false);

  const logs = [
    "Initializing Neural Engine...",
    "Loading Projects...",
    "Loading Knowledge Base...",
    "Connecting GitHub...",
    "Loading System Metrics...",
    "Authenticating Visitor...",
    "Checking System Health...",
    "System Ready."
  ];

  useEffect(() => {
    // Total boot animation duration = ~2.0 seconds (8 logs * 250ms)
    // Progress bar increments smoothly
    const totalDuration = 2200;
    const intervalTime = 20;
    const increment = 100 / (totalDuration / intervalTime);

    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(timer);
        setBootDone(true);
      }
      setProgress(Math.floor(currentProgress));
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Update current log index as progress advances
  useEffect(() => {
    const step = 100 / logs.length;
    const currentStep = Math.min(
      logs.length - 1,
      Math.floor(progress / step)
    );
    setCurrentLine(currentStep);
  }, [progress]);

  // Listen to ENTER key to complete boot sequence once system is ready
  useEffect(() => {
    if (!bootDone) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        onComplete();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [bootDone, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black font-mono text-xs select-none"
    >
      {/* Scanlines texture overlay */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.15]" />

      <div className="w-[90%] max-w-[450px] space-y-6 text-left relative">
        {/* Skip Animation Overlay Trigger Button */}
        <button
          onClick={onComplete}
          className="absolute -top-12 right-0 rounded border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] uppercase tracking-wider text-neutral-400 hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer z-50"
        >
          Skip Intro
        </button>

        {/* OS logo block */}
        <div className="flex items-center space-x-3 border-b border-white/10 pb-4">
          <div className="h-2 w-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="text-sm font-semibold tracking-[0.2em] text-white uppercase">
            KRISH AI OS
          </span>
          <span className="text-[10px] text-muted-foreground uppercase ml-auto">
            v3.0.0-PROD
          </span>
        </div>

        {/* Dynamic logs sequence list */}
        <div className="min-h-[180px] space-y-2 text-neutral-400">
          {logs.slice(0, currentLine + 1).map((log, index) => {
            const isLast = index === currentLine;
            const isCompleted = index < currentLine || bootDone;

            return (
              <div key={index} className="flex items-center space-x-2 leading-relaxed">
                {isCompleted ? (
                  <span className="text-accent-green font-bold">[ OK ]</span>
                ) : (
                  <span className="text-accent-cyan font-bold animate-pulse">[LOAD]</span>
                )}
                <span className={isLast && !bootDone ? "text-white typing-cursor" : "text-neutral-300"}>
                  {log}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress bar container */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between font-mono text-[9px] text-neutral-500">
            <span>MEM_BUFFER_SYNC</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div
              className="h-full bg-accent-cyan transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Enter key completion prompt */}
        <AnimatePresence>
          {bootDone && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="pt-4 text-center"
            >
              <button
                onClick={onComplete}
                className="inline-flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest text-accent-cyan animate-pulse hover:underline cursor-pointer"
              >
                <span>&gt; PRESS ENTER TO CONTINUE</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 font-mono text-[9px] text-neutral-700 uppercase tracking-widest">
        Neural Core system boots under 3.0s
      </div>
    </motion.div>
  );
}
