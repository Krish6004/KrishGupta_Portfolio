"use client";

import { Terminal } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#050816] py-12 font-mono text-xs select-none">
      <div className="mx-auto max-w-7xl px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left segment: Brand and Copyright */}
        <div className="flex items-center space-x-2 text-neutral-500">
          <Terminal className="h-4 w-4 text-accent-cyan" />
          <span>KRISH AI OS [Version 1.0.0]</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">© {currentYear} Krish Gupta. All rights reserved.</span>
        </div>

        {/* Center: Heart credits */}
        <div className="text-neutral-400">
          Built with <span className="text-rose-500 animate-pulse">❤️</span> by{" "}
          <a
            href="https://github.com/Krish6004"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-accent-cyan hover:underline transition"
          >
            Krish Gupta
          </a>
        </div>

        {/* Right segment: System Status */}
        <div className="flex items-center space-x-2 text-accent-green">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
          </span>
          <span>SYSTEM_STATUS: SECURE_CORE</span>
        </div>
      </div>
    </footer>
  );
}
