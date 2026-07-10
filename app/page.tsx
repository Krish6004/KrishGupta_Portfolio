"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Core OS components
import Loader from "@/components/OS/Loader";
import PointerTracker from "@/components/OS/PointerTracker";
import Background from "@/components/OS/Background";
import OSShell from "@/components/OS/OSShell";
import Footer from "@/components/OS/Footer";

// Storytelling portfolio sections
import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import Skills from "@/components/Sections/Skills";
import Projects from "@/components/Sections/Projects";
import Achievements from "@/components/Sections/Achievements";
import Contact from "@/components/Sections/Contact";

// Viewport-aware scroll entry animation wrapper component
function ScrollSection({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35, filter: "blur(8px)", scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [isAiOpen, setIsAiOpen] = useState(false);

  // Lock scrollbar while boot loading is active
  useEffect(() => {
    if (booting) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      document.body.style.overflowX = "hidden";
    }
  }, [booting]);

  // Dispatch global keydowns to toggle Command Palette programmatically
  const handleTriggerSearch = () => {
    if (typeof window === "undefined") return;
    const event = new KeyboardEvent("keydown", {
      key: "k",
      metaKey: true,
      bubbles: true,
    });
    window.dispatchEvent(event);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {booting && (
          <Loader key="loader" onComplete={() => setBooting(false)} />
        )}
      </AnimatePresence>

      {!booting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative min-h-screen flex flex-col bg-[#050816]"
        >
          {/* Subtle cursor illumination overlay */}
          <PointerTracker />

          {/* Particle background */}
          <Background />

          {/* OS layout shell wrapping the portfolio layout */}
          <OSShell
            onSearchClick={handleTriggerSearch}
            isAiOpen={isAiOpen}
            setIsAiOpen={setIsAiOpen}
          >
            {/* Center layout scrolls normally under status bar */}
            <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 pb-12">
              
              {/* Hero block welcomes visitors */}
              <Hero onAskAi={() => setIsAiOpen(true)} />

              {/* Parallax viewport sections */}
              <ScrollSection>
                <About />
              </ScrollSection>

              <ScrollSection>
                <Projects />
              </ScrollSection>

              <ScrollSection>
                <Skills />
              </ScrollSection>

              <ScrollSection>
                <Achievements />
              </ScrollSection>

              <ScrollSection>
                <Contact />
              </ScrollSection>

            </main>
            
            {/* Global Footer */}
            <Footer />
          </OSShell>
        </motion.div>
      )}
    </>
  );
}
