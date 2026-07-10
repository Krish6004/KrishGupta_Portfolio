"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Briefcase, Code, Cpu, FolderGit2, Star, Timer, FileDown, Heart } from "lucide-react";

interface SmartMicroWidgetsProps {
  activeSection: string;
}

interface WidgetItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  colorClass: string;
  link?: string;
  download?: boolean;
}

export default function SmartMicroWidgets({ activeSection }: SmartMicroWidgetsProps) {
  // Determine widgets based on the active section
  const getWidgetsForSection = (section: string): WidgetItem[] => {
    switch (section) {
      case "skills":
        return [
          { id: "lang", label: "Java | Python | C++", icon: Code, colorClass: "text-accent-cyan border-accent-cyan/15 bg-accent-cyan/5" },
          { id: "aiml", label: "PyTorch | Scikit-Learn", icon: Cpu, colorClass: "text-accent-purple border-accent-purple/15 bg-accent-purple/5" },
          { id: "webtech", label: "Node | FastAPI | Next.js", icon: Star, colorClass: "text-accent-green border-accent-green/15 bg-accent-green/5" },
        ];
      case "projects":
        return [
          { id: "proj-count", label: "12+ Completed", icon: FolderGit2, colorClass: "text-accent-cyan border-accent-cyan/15 bg-accent-cyan/5" },
          { id: "proj-feat", label: "Coastal Guardian", icon: Star, colorClass: "text-accent-purple border-accent-purple/15 bg-accent-purple/5" },
          { id: "proj-git", label: "GitHub: Active", icon: Code, colorClass: "text-accent-green border-accent-green/15 bg-accent-green/5" },
        ];
      case "achievements":
        return [
          { id: "ach-aws", label: "AWS Certified", icon: Award, colorClass: "text-accent-cyan border-accent-cyan/15 bg-accent-cyan/5" },
          { id: "ach-deep", label: "DeepLearning.AI", icon: Cpu, colorClass: "text-accent-purple border-accent-purple/15 bg-accent-purple/5" },
          { id: "ach-bplan", label: "B-Plan: 3rd Place", icon: Star, colorClass: "text-accent-green border-accent-green/15 bg-accent-green/5" },
        ];
      case "contact":
        return [
          { id: "ct-hire", label: "Open to Internships", icon: Briefcase, colorClass: "text-accent-cyan border-accent-cyan/15 bg-accent-cyan/5" },
          { id: "ct-resp", label: "Response: <24h", icon: Timer, colorClass: "text-accent-purple border-accent-purple/15 bg-accent-purple/5" },
          { id: "ct-resume", label: "Get Resume", icon: FileDown, colorClass: "text-accent-green border-accent-green/15 bg-accent-green/5", link: "/resume.pdf", download: true },
        ];
      case "home":
      default:
        return [
          { id: "home-intern", label: "Open to Internships", icon: Briefcase, colorClass: "text-accent-green border-accent-green/15 bg-accent-green/5" },
          { id: "home-gpa", label: "CGPA: 8.55 / 10", icon: Award, colorClass: "text-accent-cyan border-accent-cyan/15 bg-accent-cyan/5" },
          { id: "home-proj", label: "12+ Projects", icon: FolderGit2, colorClass: "text-accent-purple border-accent-purple/15 bg-accent-purple/5" },
          { id: "home-aiml", label: "AI/ML Engineer", icon: Cpu, colorClass: "text-accent-cyan border-accent-cyan/15 bg-accent-cyan/5" },
        ];
    }
  };

  const widgets = getWidgetsForSection(activeSection);

  return (
    <div className="fixed right-6 top-[35%] -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3 items-end select-none pointer-events-none w-64">
      <AnimatePresence mode="popLayout">
        {widgets.map((widget, index) => {
          const Icon = widget.icon;
          const motionProps = {
            initial: { opacity: 0, x: 30, scale: 0.9 },
            animate: { opacity: 1, x: 0, scale: 1 },
            exit: { opacity: 0, x: -10, scale: 0.95 },
            transition: { duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] as const }
          };

          const innerContent = (
            <>
              <Icon className="h-3 w-3 shrink-0" />
              <span className="truncate">{widget.label}</span>
              {widget.id.includes("intern") && (
                <span className="relative flex h-1.5 w-1.5 ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-green"></span>
                </span>
              )}
            </>
          );

          if (widget.link) {
            return (
              <motion.a
                key={widget.id}
                href={widget.link}
                download={widget.download}
                {...motionProps}
                className={`pointer-events-auto flex items-center space-x-2 px-3 py-1.5 rounded-full border shadow-sm font-mono text-[9px] font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:bg-white/10 ${widget.colorClass}`}
              >
                {innerContent}
              </motion.a>
            );
          }

          return (
            <motion.div
              key={widget.id}
              {...motionProps}
              className={`pointer-events-auto flex items-center space-x-2 px-3 py-1.5 rounded-full border shadow-sm font-mono text-[9px] font-semibold uppercase tracking-wider ${widget.colorClass}`}
            >
              {innerContent}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
