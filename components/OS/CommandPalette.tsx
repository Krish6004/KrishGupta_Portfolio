"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Navigation, ExternalLink, Palette, Command, Keyboard, FileText } from "lucide-react";
import { projects } from "@/data/projectsData";
import { skills } from "@/data/skillsData";
import { portfolioConfig } from "@/data/portfolioConfig";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Navigation" | "Actions" | "Search Results" | "Links";
  shortcut?: string;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Command items static array
  const navigateTo = (path: string, hash?: string) => {
    setIsOpen(false);
    router.push(path);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  };

  const toggleSkin = (skin: "standard" | "matrix" | "cyberpunk") => {
    const root = document.documentElement;
    if (skin === "standard") {
      root.style.setProperty("--primary", "#00F5FF");
      root.style.setProperty("--background", "#050816");
      root.style.setProperty("--accent", "rgba(0, 245, 255, 0.08)");
      root.style.setProperty("--ring", "#00F5FF");
    } else if (skin === "matrix") {
      root.style.setProperty("--primary", "#00FF94");
      root.style.setProperty("--background", "#020804");
      root.style.setProperty("--accent", "rgba(0, 255, 148, 0.08)");
      root.style.setProperty("--ring", "#00FF94");
    } else if (skin === "cyberpunk") {
      root.style.setProperty("--primary", "#FF007F");
      root.style.setProperty("--background", "#0d0115");
      root.style.setProperty("--accent", "rgba(255, 0, 127, 0.08)");
      root.style.setProperty("--ring", "#FF007F");
    }
    setIsOpen(false);
  };

  const defaultCommands: CommandItem[] = [
    // Navigations
    { id: "nav-home", title: "Go to Dashboard", subtitle: "Open Main Portfolio Desktop Panel", category: "Navigation", shortcut: "G D", action: () => navigateTo("/") },
    { id: "nav-terminal", title: "Open AI Terminal", subtitle: "Launch Unix Shell Command Window", category: "Navigation", shortcut: "G T", action: () => navigateTo("/terminal") },
    { id: "nav-dashboard", title: "Open Project Dashboard", subtitle: "Visual charts stats dashboard", category: "Navigation", shortcut: "G B", action: () => navigateTo("/dashboard") },
    { id: "nav-blog", title: "Open MDX Blog Feed", subtitle: "Read Technical Articles & Guides", category: "Navigation", shortcut: "G W", action: () => navigateTo("/blog") },
    { id: "nav-now", title: "Open Now Page", subtitle: "Current Focus and Active Goals", category: "Navigation", shortcut: "G N", action: () => navigateTo("/now") },
    
    // Actions
    { id: "act-theme-std", title: "Skin: Cyan OS (Standard)", subtitle: "Apply Cyan glowing layout colors", category: "Actions", shortcut: "S 1", action: () => toggleSkin("standard") },
    { id: "act-theme-mtx", title: "Skin: Matrix Green (Retro)", subtitle: "Apply Green retro terminal styling", category: "Actions", shortcut: "S 2", action: () => toggleSkin("matrix") },
    { id: "act-theme-cyb", title: "Skin: Cyberpunk Pink (Neon)", subtitle: "Apply Neon pink glow colors", category: "Actions", shortcut: "S 3", action: () => toggleSkin("cyberpunk") },
    
    // External links
    { id: "lnk-resume", title: "Download Resume", subtitle: "Open PDF Document", category: "Links", shortcut: "D R", action: () => window.open("/resume.pdf", "_blank") },
    { id: "lnk-github", title: "Open GitHub Profile", subtitle: `github.com/${portfolioConfig.github.username}`, category: "Links", shortcut: "O G", action: () => window.open(`https://github.com/${portfolioConfig.github.username}`, "_blank") },
    { id: "lnk-linkedin", title: "Open LinkedIn Profile", subtitle: "linkedin.com/in/krish-gupta...", category: "Links", shortcut: "O L", action: () => window.open("https://linkedin.com/in/krish-gupta-488743330", "_blank") },
  ];

  // Hotkey hooks configuration
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle palette: Command + K / Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setShowShortcuts(false);
      }
      
      // Open shortcuts helper panel on raw "?" input (if not inside an input box)
      if (e.key === "?" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
      }

      // Close modal on Escape
      if (e.key === "Escape") {
        setIsOpen(false);
        setShowShortcuts(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Autofocus input box when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setActiveIndex(0);
      setQuery("");
    }
  }, [isOpen]);

  // Combine static commands and filter by query
  const filteredCommands = (() => {
    const term = query.toLowerCase().trim();
    if (!term) return defaultCommands;

    const results: CommandItem[] = [];

    // 1. Check static navigation and actions
    defaultCommands.forEach((cmd) => {
      if (cmd.title.toLowerCase().includes(term) || cmd.subtitle.toLowerCase().includes(term)) {
        results.push(cmd);
      }
    });

    // 2. Search projects list
    projects.forEach((proj) => {
      if (proj.name.toLowerCase().includes(term) || proj.techStack.some(t => t.toLowerCase().includes(term))) {
        results.push({
          id: `proj-${proj.id}`,
          title: `Project: ${proj.name}`,
          subtitle: `View dynamic case study - [${proj.category}]`,
          category: "Search Results",
          action: () => navigateTo(`/projects/${proj.id}`),
        });
      }
    });

    // 3. Search skills list
    skills.forEach((skill) => {
      if (skill.name.toLowerCase().includes(term) || skill.description.toLowerCase().includes(term)) {
        results.push({
          id: `skill-${skill.name.toLowerCase()}`,
          title: `Skill: ${skill.name}`,
          subtitle: skill.description,
          category: "Search Results",
          action: () => navigateTo("/", "skills"),
        });
      }
    });

    return results;
  })();

  // Keyboard navigation handles inside the items list
  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCommands[activeIndex]) {
        filteredCommands[activeIndex].action();
      }
    }
  };

  return (
    <>
      {/* HUD floating Command Palette activation indicator */}
      <div className="fixed bottom-6 right-6 z-40 select-none">
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#050816]/80 text-accent-cyan shadow-lg backdrop-blur-md hover:bg-white hover:text-black hover:border-white transition-all duration-300"
          title="Open Command Palette (Cmd+K)"
        >
          <Command className="h-4.5 w-4.5" />
        </button>
      </div>

      <AnimatePresence>
        {/* Command Palette dialog overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            {/* Clickable backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#050816]/75 backdrop-blur-sm"
            />

            {/* Main Dialog Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-[650px] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d24]/95 text-white shadow-2xl backdrop-blur-xl flex flex-col max-h-[80vh]"
              onKeyDown={handleListKeyDown}
            >
              {/* Search Header Input bar */}
              <div className="flex items-center space-x-3.5 border-b border-white/5 px-4.5 py-4 shrink-0">
                <Search className="h-4.5 w-4.5 text-neutral-500" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search portfolio components..."
                  className="w-full bg-transparent font-mono text-xs text-white placeholder-neutral-500 focus:outline-none"
                />
                <div className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-neutral-400">
                  ESC
                </div>
              </div>

              {/* Items List body */}
              <div className="flex-1 overflow-y-auto p-2.5">
                {filteredCommands.length > 0 ? (
                  <div className="space-y-4">
                    {/* Render lists grouped by categories */}
                    {["Navigation", "Actions", "Search Results", "Links"].map((cat) => {
                      const catItems = filteredCommands.filter((item) => item.category === cat);
                      if (catItems.length === 0) return null;

                      return (
                        <div key={cat} className="space-y-1">
                          {/* Category headers */}
                          <div className="px-3 py-1 text-[9px] uppercase font-mono tracking-widest text-neutral-500">
                            {cat}
                          </div>
                          
                          {/* Category Commands */}
                          <div className="space-y-0.5">
                            {catItems.map((item) => {
                              // Find absolute index of item within the flat filtered array for highlight matching
                              const flatIndex = filteredCommands.findIndex((fi) => fi.id === item.id);
                              const isHighlighted = flatIndex === activeIndex;

                              return (
                                <button
                                  key={item.id}
                                  onClick={item.action}
                                  onMouseMove={() => setActiveIndex(flatIndex)}
                                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors font-sans ${
                                    isHighlighted
                                      ? "bg-white/5 text-white"
                                      : "bg-transparent text-neutral-400"
                                  }`}
                                >
                                  <div className="flex items-center space-x-3.5 min-w-0">
                                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
                                      isHighlighted ? "bg-white/5 border-white/10" : "bg-white/[0.01] border-white/5"
                                    }`}>
                                      {item.category === "Navigation" && <Navigation className="h-3.5 w-3.5 text-accent-cyan" />}
                                      {item.category === "Actions" && <Palette className="h-3.5 w-3.5 text-accent-purple" />}
                                      {item.category === "Links" && <ExternalLink className="h-3.5 w-3.5 text-accent-green" />}
                                      {item.category === "Search Results" && <Search className="h-3.5 w-3.5 text-white" />}
                                    </div>
                                    <div className="truncate">
                                      <p className="text-xs font-semibold">{item.title}</p>
                                      <p className="text-[10px] text-neutral-500 truncate mt-0.5">{item.subtitle}</p>
                                    </div>
                                  </div>

                                  {item.shortcut && (
                                    <div className="hidden sm:flex items-center space-x-1 font-mono text-[9px] text-neutral-500">
                                      {item.shortcut.split(" ").map((s, si) => (
                                        <kbd key={si} className="rounded border border-white/10 bg-white/5 px-1 py-0.5">
                                          {s}
                                        </kbd>
                                      ))}
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Empty state results */
                  <div className="py-12 text-center space-y-2">
                    <p className="text-xs text-neutral-500 font-mono">No matching console operations found.</p>
                  </div>
                )}
              </div>

              {/* Status footer bar */}
              <div className="border-t border-white/5 px-4.5 py-3.5 flex items-center justify-between text-[9px] font-mono text-neutral-500 select-none shrink-0 bg-white/[0.01]">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center"><Keyboard className="h-3.5 w-3.5 mr-1" /> Navigation</span>
                  <span>↑↓ Navigate</span>
                  <span>↵ Select</span>
                </div>
                <span>⌘K Toggle</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Keyboard shortcuts panel overlay */}
      <AnimatePresence>
        {showShortcuts && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShortcuts(false)}
              className="absolute inset-0 bg-[#050816]/75 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative w-full max-w-[400px] rounded-xl border border-white/10 bg-[#0a0d24] p-6 text-white shadow-2xl backdrop-blur-xl space-y-5"
            >
              <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                <Keyboard className="h-4.5 w-4.5 text-accent-cyan" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
                  OS System Shortcuts
                </h3>
              </div>
              
              <div className="space-y-3 font-mono text-xs text-neutral-400">
                <div className="flex justify-between">
                  <span>Open Command Palette</span>
                  <span className="text-white">⌘+K / Ctrl+K</span>
                </div>
                <div className="flex justify-between">
                  <span>Toggle Shortcuts Guide</span>
                  <span className="text-white">?</span>
                </div>
                <div className="flex justify-between">
                  <span>Close Modals / Overlays</span>
                  <span className="text-white">ESC</span>
                </div>
                <div className="flex justify-between">
                  <span>Terminal History Scroll</span>
                  <span className="text-white">↑↓ Arrow Keys</span>
                </div>
                <div className="flex justify-between">
                  <span>Terminal Autocomplete</span>
                  <span className="text-white">Tab Key</span>
                </div>
              </div>
              
              <button
                onClick={() => setShowShortcuts(false)}
                className="w-full rounded-lg bg-accent-cyan py-2.5 font-mono text-xs font-semibold text-black hover:bg-white transition"
              >
                Close Guide
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
