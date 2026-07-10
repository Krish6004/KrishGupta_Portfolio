"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { blogPosts, BlogPost } from "@/data/blogData";
import { ArrowLeft, Search, Calendar, Clock, BookOpen, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogIndexPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const router = useRouter();

  const categories = ["All", "AI", "Machine Learning", "Python", "Career", "Projects", "Learning"];

  // Filter posts based on search term and category
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesQuery =
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 py-24 md:px-12 select-none relative">
      {/* Scanline pattern */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.05]" />

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Navigation header */}
        <div className="flex items-center space-x-3 text-left border-b border-white/5 pb-6">
          <button
            onClick={() => router.push("/")}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          
          <div>
            <div className="inline-flex items-center space-x-2 font-mono text-[9px] text-accent-cyan uppercase tracking-widest">
              <span>sys.knowledge_logs</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Engineering Blog
            </h1>
          </div>
        </div>

        {/* Search and Category Filter inputs */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* Search Input bar */}
            <div className="relative flex-grow flex items-center">
              <Search className="absolute left-3 h-4 w-4 text-neutral-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, topics, or tags..."
                className="w-full rounded-xl bg-white/5 border border-white/5 pl-10 pr-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-accent-cyan/30"
              />
            </div>
            
            {/* Category tabs */}
            <div className="flex overflow-x-auto gap-1 border border-white/5 bg-white/[0.01] p-1 rounded-xl scrollbar-none">
              {categories.slice(0, 4).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-wider transition ${
                    selectedCategory === cat
                      ? "bg-accent-cyan text-black"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Articles Feed list */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="interactive-card block p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-accent-cyan/25 transition cursor-pointer text-left group"
                  onClick={() => router.push(`/blog/${post.slug}`)}
                >
                  <div className="space-y-3.5">
                    {/* Header tags metadata */}
                    <div className="flex flex-wrap items-center gap-3.5 text-[10px] font-mono text-neutral-500">
                      <span className="text-accent-cyan uppercase font-bold">{post.category}</span>
                      <span className="flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" /> {post.date}</span>
                      <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1" /> {post.readTime}</span>
                    </div>

                    {/* Article title */}
                    <h2 className="text-lg font-bold text-white group-hover:text-accent-cyan transition duration-300">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-xs leading-relaxed text-neutral-400">
                      {post.excerpt}
                    </p>

                    {/* Footer tags list */}
                    <div className="flex justify-between items-center pt-2">
                      <div className="flex flex-wrap gap-1">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-white/5 px-2 py-0.5 font-mono text-[9px] text-neutral-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center font-mono text-[10px] text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>Read Log</span>
                        <ChevronRight className="h-3.5 w-3.5 ml-1" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-16 text-center space-y-2">
                <BookOpen className="h-8 w-8 text-neutral-600 mx-auto animate-pulse" />
                <p className="font-mono text-xs text-neutral-500">No blog articles match your parameters.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
