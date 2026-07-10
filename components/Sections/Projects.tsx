"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { projects, Project } from "@/data/projectsData";
import { Search, ArrowRight, FolderCode, BookOpen, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCardInteraction } from "@/hooks/useCardInteraction";

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  const cardRef = useCardInteraction();

  return (
    <motion.div
      ref={cardRef as any}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className="group flex flex-col h-full rounded-2xl overflow-hidden glass-card cursor-pointer relative transition-all duration-300"
      style={{ willChange: "transform" }}
    >
      {/* Local Spotlight Glow following pointer coordinates */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(150px circle at var(--local-x, -1000px) var(--local-y, -1000px), rgba(0, 245, 255, 0.06), transparent 80%)`,
        }}
      />

      {/* Image container */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-neutral-950/45 border-b border-white/5">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `radial-gradient(circle, #00F5FF 1.5px, transparent 1.5px)`,
            backgroundSize: "20px 20px",
          }}
        />

        {/* Visual mock wrapper with slight zoom effect on hover */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-accent-purple/20 via-transparent to-accent-cyan/10 transition-transform duration-500 ease-out group-hover:scale-105">
          <FolderCode className="h-7 w-7 text-accent-cyan mb-2" />
          <span className="font-mono text-[9px] tracking-wider text-accent-cyan mb-1 uppercase">
            PROTOTYPE_FRAME_{index + 1}
          </span>
          <span className="font-sans text-sm font-semibold text-white tracking-wide">
            {project.name}
          </span>
        </div>

        {/* Overlaid category tag */}
        <div className="absolute top-3 right-3 z-20">
          <span className="rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-accent-purple border border-white/5">
            {project.category}
          </span>
        </div>

        {/* Overlaid tech tags list */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1 z-20 transition-all duration-300 opacity-80 group-hover:opacity-100">
          {project.techStack.slice(0, 2).map((tech) => (
            <span
              key={tech}
              className="rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-accent-cyan border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6 space-y-4 text-left relative z-20">
        <h3 className="font-sans text-lg font-bold text-white group-hover:text-accent-cyan transition-colors duration-300">
          {project.name}
        </h3>

        <p className="text-xs text-neutral-400 leading-relaxed flex-1">
          {project.shortDescription}
        </p>

        {/* Action Footers: Explore arrow slides slightly on hover */}
        <div className="flex items-center text-xs font-mono text-accent-cyan pt-2 group-hover:text-white transition-colors duration-300">
          <span>Explore Case Study</span>
          <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-2" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const router = useRouter();

  const categories = [
    "All", "AI", "Machine Learning", "Full Stack", "Web", "NLP", "Hackathon", "College"
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "All" ||
      project.category === activeCategory ||
      (activeCategory === "AI" && (project.category === "AI" || project.category === "NLP")) ||
      (activeCategory === "Machine Learning" && (project.category === "Machine Learning" || project.category === "NLP"));

    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleCardClick = (id: string) => {
    router.push(`/projects/${id}`);
  };

  return (
    <section id="projects" className="relative py-24 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-accent-cyan uppercase tracking-widest mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span>sys.projects_repo</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected Works
          </h2>
        </div>

        {/* Search Bar & Category Filters wrapper */}
        <div className="mb-10 space-y-6 border-b border-white/5 pb-8">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
            {/* Real-time search field */}
            <div className="relative flex-grow flex items-center">
              <Search className="absolute left-3.5 h-4.5 w-4.5 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, technologies, or keywords..."
                className="w-full rounded-xl bg-white/5 border border-white/5 pl-11 pr-4 py-2.5 font-mono text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-accent-cyan/30"
              />
            </div>

            {/* Category horizontal filters */}
            <div className="flex overflow-x-auto gap-1 border border-white/5 bg-white/[0.01] p-1 rounded-xl scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider transition whitespace-nowrap ${
                    activeCategory === cat
                      ? "bg-accent-cyan text-black font-semibold shadow-[0_0_12px_rgba(0,245,255,0.3)]"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid list */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onClick={() => handleCardClick(project.id)}
                />
              ))
            ) : (
              <div className="py-16 text-center col-span-full space-y-2">
                <Layers className="h-8 w-8 text-neutral-600 mx-auto animate-pulse" />
                <p className="font-mono text-xs text-neutral-500">No projects match your search query.</p>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
