"use client";

import React, { use, useState } from "react";
import { useRouter } from "next/navigation";
import { blogPosts } from "@/data/blogData";
import { ArrowLeft, Calendar, Clock, Share2, ShieldAlert, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#050816] text-white flex flex-col items-center justify-center font-mono">
        <ShieldAlert className="h-10 w-10 text-[#ff3366] animate-pulse mb-4" />
        <h1 className="text-sm font-bold">ARTICLE_NOT_FOUND</h1>
        <button
          onClick={() => router.push("/blog")}
          className="mt-6 rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-xs hover:bg-white/10 transition"
        >
          Return to Blog
        </button>
      </div>
    );
  }

  // Copy article link tool
  const handleShare = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Custom regex-free robust markdown elements parser for React
  const parseMarkdown = (text: string) => {
    const lines = text.split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];

    lines.forEach((line, index) => {
      // Toggle Code Blocks
      if (line.trim().startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${index}`} className="p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-[10px] sm:text-xs text-accent-green overflow-x-auto my-5 select-text leading-relaxed">
              <code>{codeBlockContent.join("\n")}</code>
            </pre>
          );
          codeBlockContent = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        return;
      }

      const trimmed = line.trim();
      if (!trimmed) return;

      // Headers
      if (trimmed.startsWith("# ")) {
        elements.push(
          <h1 key={index} className="text-xl md:text-2xl font-extrabold text-white mt-8 mb-4 tracking-tight">
            {trimmed.slice(2)}
          </h1>
        );
      } else if (trimmed.startsWith("### ")) {
        elements.push(
          <h3 key={index} className="text-sm font-bold uppercase tracking-wider text-accent-cyan mt-6 mb-2">
            {trimmed.slice(4)}
          </h3>
        );
      } else if (trimmed.startsWith("## ")) {
        const titleText = trimmed.slice(3);
        const anchorId = titleText.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        elements.push(
          <h2 key={index} id={anchorId} className="text-base md:text-lg font-bold text-white mt-8 mb-3 border-b border-white/5 pb-2">
            {titleText}
          </h2>
        );
      } else if (trimmed.startsWith("- ")) {
        elements.push(
          <div key={index} className="flex items-start space-x-2.5 my-1 text-xs text-neutral-400 pl-4">
            <span className="text-accent-cyan font-bold font-mono">&gt;</span>
            <span>{trimmed.slice(2)}</span>
          </div>
        );
      } else {
        // Simple paragraph output
        elements.push(
          <p key={index} className="text-xs md:text-sm text-neutral-400 leading-relaxed my-3 font-sans">
            {trimmed}
          </p>
        );
      }
    });

    return elements;
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 py-24 md:px-12 relative overflow-x-hidden select-text">
      {/* Scanline pattern */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.05]" />

      <div className="max-w-5xl mx-auto">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-10">
          <div className="flex items-center space-x-3 text-left">
            <button
              onClick={() => router.push("/blog")}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <div className="inline-flex items-center space-x-2 font-mono text-[9px] text-accent-cyan uppercase tracking-widest">
                <span>sys.blog_reader</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white max-w-md truncate">
                {post.title}
              </h1>
            </div>
          </div>

          {/* Share article button */}
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] text-neutral-300 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent-green" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>Share Log</span>
              </>
            )}
          </button>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Main Article column */}
          <article className="lg:col-span-8 space-y-6 text-left">
            {/* Header tags log details */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500 border-b border-white/5 pb-4">
              <span className="text-accent-cyan font-bold uppercase">{post.category}</span>
              <span>•</span>
              <span className="flex items-center"><Calendar className="h-4 w-4 mr-1.5" /> {post.date}</span>
              <span>•</span>
              <span className="flex items-center"><Clock className="h-4 w-4 mr-1.5" /> {post.readTime}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl font-extrabold sm:text-3xl text-white tracking-tight leading-tight">
              {post.title}
            </h1>

            {/* Markdown rendered nodes */}
            <div className="pt-2 text-neutral-300 space-y-4">
              {parseMarkdown(post.content)}
            </div>
          </article>

          {/* Sticky Sidebar table of contents */}
          <aside className="lg:col-span-4 sticky top-28 hidden lg:block text-left space-y-6 select-none">
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-semibold border-b border-white/5 pb-2">
                Table of Contents
              </h3>
              
              <nav className="space-y-3 font-mono text-[11px]">
                {post.tableOfContents.map((toc) => {
                  const linkId = toc.text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                  return (
                    <a
                      key={toc.id}
                      href={`#${linkId}`}
                      className="block text-neutral-400 hover:text-accent-cyan transition duration-200"
                    >
                      {`> ${toc.text}`}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Key Tags card */}
            <div className="glass-card rounded-xl p-5 space-y-3">
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-neutral-500 font-semibold">
                Keywords Index
              </h4>
              <div className="flex flex-wrap gap-1">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-white/5 px-2.5 py-0.5 font-mono text-[9px] text-neutral-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
