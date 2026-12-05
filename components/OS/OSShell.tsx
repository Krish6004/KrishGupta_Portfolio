"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderCode,
  Cpu,
  Award,
  BookOpen,
  Mail,
  Terminal as TermIcon,
  MessageSquare,
  Search,
  Clock,
  Compass,
  Coffee,
  X,
  Send,
  ShieldAlert,
  ChevronRight,
  Sun,
  Palette
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AIStatusTerminal from "./AIStatusTerminal";
import SmartMicroWidgets from "./SmartMicroWidgets";
import Navbar from "./Navbar";

interface OSShellProps {
  children: React.ReactNode;
  onSearchClick: () => void;
  isAiOpen: boolean;
  setIsAiOpen: (open: boolean) => void;
}

export default function OSShell({ children, onSearchClick, isAiOpen, setIsAiOpen }: OSShellProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [time, setTime] = useState("");
  const router = useRouter();

  // Chatbot state
  const [chatInput, setChatInput] = useState("");
  const [chatLogs, setChatLogs] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: "Hello! I am the OS Assistant. Ask me about Krish's projects, technical skills, resume, or educational background!" },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Digital clock ticks
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    tick();
    const interval = setInterval(tick, 60000);
    return () => clearInterval(interval);
  }, []);

  // Monitor scrolling to highlight dock icon based on active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const sections = ["home", "projects", "skills", "achievements", "contact"];
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll to anchor offsets
  const scrollTo = (id: string) => {
    if (id === "blog") {
      router.push("/blog");
      return;
    }
    if (id === "terminal") {
      router.push("/terminal");
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const offset = 48; // Top status bar height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  // AI chat replies
  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const query = chatInput.trim();
    if (!query) return;

    const userMsg = { sender: "user" as const, text: query };
    const normalized = query.toLowerCase();
    let reply = "";

    if (normalized.includes("project")) {
      reply = "Krish has built production AI & full-stack systems including: 1. DocMind AI (Hybrid RAG with Dense + BM25 + RRF & Gemini APIs); 2. Know Your Market (EvolveGCN, PCMCI+, change point detection & LLM risk briefs); 3. ShareBox (JWT + Cloudinary + QR file-sharing MERN platform); 4. Coastal Guardian (CLIP + CNN marine pollution detection); 5. Smart Attendance System (OpenCV, Face Recognition & Flask). Click any card in Selected Works to view its full case study!";
    } else if (normalized.includes("skill") || normalized.includes("tech")) {
      reply = "His skillset spans Python (FastAPI, Scikit-Learn, PyTorch), JavaScript/TypeScript (React, Next.js, Node, Three.js), database setups (Postgres, MongoDB), and cloud/infra pipelines (Docker, Git, Firebase).";
    } else if (normalized.includes("resume") || normalized.includes("cv")) {
      reply = "You can download his resume from the right diagnostics panel, or by opening the Command Palette (Cmd + K).";
    } else if (normalized.includes("contact") || normalized.includes("email") || normalized.includes("hire")) {
      reply = "You can send direct messages using the contact transmitter form at the bottom of the page, or email him at krishgupta28706@gmail.com.";
    } else if (normalized.includes("college") || normalized.includes("education")) {
      reply = "Krish is currently pursuing a B.Tech degree in CSE (Artificial Intelligence & Machine Learning), holding a competitive 8.55/10 CGPA.";
    } else {
      reply = "Hello! Ask me about Krish's technical stack, active AI models, timeline milestones, or how to get in touch.";
    }

    setChatLogs((prev) => [...prev, userMsg, { sender: "ai", text: reply }]);
    setChatInput("");
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  return (
    <div className="min-h-screen text-white flex flex-col relative select-none">
      
      {/* 1. TOP MINIMAL OS STATUS BAR */}
      <header className="fixed top-0 left-0 right-0 z-[100] bg-[#050816]/75 border-b border-white/5 px-6 h-8 flex items-center justify-between font-mono text-[9px] text-neutral-400 select-none backdrop-blur-md">
        <div className="flex items-center space-x-4">
          <span className="text-white font-bold tracking-wider cursor-pointer" onClick={() => scrollTo("home")}>
            AI_OS v3.0
          </span>
          <span className="flex items-center text-[8px] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-green mr-1.5 animate-pulse" />
            Online
          </span>
        </div>

        {/* Live clock and gateways status indicators */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-3 text-neutral-400 font-mono text-[10px]">
            <span>GITHUB: OK</span>
            <span>SYSTEM: OK</span>
          </div>
          
          <button onClick={onSearchClick} className="flex items-center space-x-1 hover:text-white transition cursor-pointer">
            <Search className="h-3 w-3" />
            <span>FIND (⌘K)</span>
          </button>
          
          <div className="flex items-center space-x-1.5 text-white font-semibold">
            <Clock className="h-3 w-3 text-accent-cyan" />
            <span>{time || "12:00 PM"}</span>
          </div>
        </div>
      </header>

      {/* 2. TOP BROWSER HEADER NAVBAR */}
      <Navbar />

      {/* 3. SMART MICRO WIDGETS (DESKTOP) */}
      <SmartMicroWidgets activeSection={activeSection} />

      {/* 4. FLOATING AI STATUS TERMINAL */}
      <AIStatusTerminal />

      {/* 5. SLIDE-OUT AI ASSISTANT PANEL */}
      <AnimatePresence>
        {isAiOpen && (
          <div className="fixed inset-y-0 right-0 z-[110] w-full sm:w-[400px] flex">
            {/* Clickable backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAiOpen(false)}
              className="absolute inset-0 -left-[100vw] bg-[#02050e]/60 backdrop-blur-sm z-10"
            />

            {/* Sidebar drawer body */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 350 }}
              className="relative w-full h-full bg-[#0a0d24]/95 border-l border-white/10 shadow-2xl flex flex-col z-20"
            >
              {/* Header Title controls */}
              <div className="flex items-center justify-between border-b border-white/5 px-6 py-4 select-none shrink-0 bg-white/[0.01]">
                <div className="flex items-center space-x-2 font-mono text-xs font-bold text-accent-cyan">
                  <Compass className="h-4.5 w-4.5 animate-spin-slow" />
                  <span>AI_OS_ASSISTANT_SHELL</span>
                </div>
                
                <button
                  onClick={() => setIsAiOpen(false)}
                  className="rounded hover:bg-white/10 p-1 text-neutral-400 hover:text-white transition cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Chat bubbles list */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 select-text text-left text-xs font-mono scrollbar-thin">
                {chatLogs.map((log, idx) => (
                  <div key={idx} className={`space-y-1.5 ${log.sender === "user" ? "text-right" : "text-left"}`}>
                    <span className={`text-[9px] uppercase font-bold ${log.sender === "user" ? "text-accent-cyan" : "text-accent-purple"}`}>
                      {log.sender === "user" ? "visitor:~$ " : "ai_kernel:~$ "}
                    </span>
                    <div className={`p-3.5 rounded-xl border leading-relaxed inline-block max-w-[85%] ${
                      log.sender === "user" ? "bg-accent-cyan/5 border-accent-cyan/15 text-white" : "bg-white/[0.02] border-white/5 text-neutral-300"
                    }`}>
                      {log.text}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Message inputs form footer */}
              <form onSubmit={handleSendChat} className="border-t border-white/5 p-4 flex gap-2 shrink-0 bg-white/[0.01]">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask the AI Core about projects, skills, or resume..."
                  className="flex-grow rounded-lg bg-white/5 border border-white/5 px-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-accent-cyan/30"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-accent-cyan px-4 text-black hover:bg-white font-mono text-xs font-bold transition cursor-pointer flex items-center"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. MAIN VERTICAL SCROLLING CONTENT WORKSPACE */}
      <div className="flex-grow pt-8 z-10 select-text">
        {children}
      </div>
    </div>
  );
}
