"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal, FileDown } from "lucide-react";
import { useMagnetic } from "@/hooks/useMagnetic";

interface NavItem {
  name: string;
  id: string;
}

const navItems: NavItem[] = [
  { name: "Dashboard", id: "home" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "Achievements", id: "achievements" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const resumeRef = useMagnetic(4);

  // Monitor scrolling to alter navigation styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update active navigation item based on section intersection states
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // triggers when section dominates screen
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

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      navItems.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050816]/75 border-b border-white/5 py-3.5 backdrop-blur-md shadow-lg"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center space-x-2.5 font-mono text-sm font-bold tracking-[0.2em] text-white transition hover:text-accent-cyan"
        >
          <Terminal className="h-4.5 w-4.5 text-accent-cyan" />
          <span className="uppercase">KRISH AI OS</span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex items-center space-x-1.5 rounded-full border border-white/5 bg-white/[0.02] p-1.5 backdrop-blur-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`relative block px-4 py-2 font-mono text-xs tracking-wider rounded-full transition-all duration-300 ${
                      isActive ? "text-white font-medium bg-white/[0.02]" : "text-neutral-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeUnderline"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Resume Download (Desktop) */}
        <div className="hidden md:block">
          <a
            ref={resumeRef as any}
            href="/resume.pdf"
            download
            className="magnetic-button flex items-center space-x-2 rounded-lg border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-2 font-mono text-xs text-accent-cyan hover:bg-accent-cyan hover:text-black transition-all duration-300"
          >
            <FileDown className="h-4 w-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="block text-white hover:text-accent-cyan md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 border-b border-white/5 bg-[#050816]/95 px-6 py-6 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col space-y-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`block font-mono text-sm ${
                        isActive ? "text-accent-cyan" : "text-muted-foreground hover:text-white"
                      }`}
                    >
                      {`> ${item.name}`}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="/resume.pdf"
                  download
                  className="flex w-full items-center justify-center space-x-2 rounded-lg border border-accent-cyan/20 bg-accent-cyan/5 py-3 font-mono text-sm text-accent-cyan hover:bg-accent-cyan hover:text-black transition-all"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
