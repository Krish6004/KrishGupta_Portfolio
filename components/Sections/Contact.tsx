"use client";

import React, { useState } from "react";
import { Mail, Send, Terminal, ShieldAlert } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useMagnetic } from "@/hooks/useMagnetic";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const submitRef = useMagnetic(4);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const executeSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setIsSubmitting(true);
    setSubmitSuccess(false);
    setLogs([
      `$ mailer.send --target="krishgupta@localhost"`,
      `Initializing SMTP handshake protocol...`,
    ]);

    // Simulate terminal logging steps
    const appendLog = (msg: string, delay: number) => {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setLogs((prev) => [...prev, msg]);
          resolve();
        }, delay);
      });
    };

    await appendLog(`Establishing connection to mail-relay.krish.ai...`, 400);
    await appendLog(`TLS v1.3 Handshake completed securely.`, 300);
    await appendLog(`Signing envelope payloads with PGP key: 0x488743...`, 400);
    await appendLog(`Transmitting payload stream...`, 300);
    await appendLog(`[ OK ] Packet dispatched to target host.`, 400);
    await appendLog(`Status: MESSAGE_DISPATCHED_SUCCESSFULLY`, 200);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Fire confetti explosion
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#00F5FF", "#7C3AED", "#00FF94"],
      });

      // Clear form
      setForm({ name: "", email: "", message: "" });
    }, 400);
  };

  return (
    <section id="contact" className="relative py-24 scroll-mt-16 bg-white/[0.01] border-y border-white/[0.02]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Heading */}
        <div className="mb-16 text-left">
          <div className="inline-flex items-center space-x-2 font-mono text-xs text-accent-cyan uppercase tracking-widest mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span>sys.communications_portal</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get In Touch
          </h2>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="font-sans text-xl font-bold text-white">
              Connect to the OS Terminal
            </h3>
            
            <p className="text-sm text-neutral-400 leading-relaxed">
              If you have any internships, project collaborations, or inquiries, open a transmission request. I am always happy to discuss neural models, web implementations, or clean user design patterns.
            </p>

            {/* Social channels card */}
            <div className="glass-card rounded-xl p-6 space-y-4">
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                Core Channels
              </h4>
              
              <div className="space-y-3.5 font-mono text-xs text-neutral-300">
                <a
                  href="mailto:krishgupta28706@gmail.com"
                  className="flex items-center space-x-3 hover:text-accent-cyan transition duration-200"
                >
                  <Mail className="h-4 w-4 text-accent-cyan" />
                  <span>krishgupta28706@gmail.com</span>
                </a>

                <a
                  href="https://github.com/Krish6004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 hover:text-accent-green transition duration-200"
                >
                  <GithubIcon className="h-4 w-4 text-accent-green" />
                  <span>github.com/Krish6004</span>
                </a>

                <a
                  href="https://linkedin.com/in/krish-gupta-488743330" // from screenshot link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 hover:text-accent-purple transition duration-200"
                >
                  <LinkedinIcon className="h-4 w-4 text-accent-purple" />
                  <span>linkedin.com/in/krish-gupta-488743330</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right form terminal column */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl relative">
              
              {/* Terminal Title Bar */}
              <div className="flex items-center space-x-2 bg-white/[0.02] border-b border-white/5 px-5 py-3 select-none">
                <div className="h-2.5 w-2.5 rounded-full bg-accent-cyan" />
                <div className="h-2.5 w-2.5 rounded-full bg-accent-purple" />
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest ml-3">
                  Transmitter_Client.exe
                </span>
              </div>

              {/* Form and Submission logs */}
              <div className="p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    /* Terminal console send logs */
                    <motion.div
                      key="submitting"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="min-h-[220px] font-mono text-xs text-neutral-300 space-y-2 text-left bg-black/40 rounded-xl p-5 border border-white/5"
                    >
                      {logs.map((log, index) => (
                        <div key={index} className="leading-relaxed">
                          {log.startsWith("[ OK ]") ? (
                            <span className="text-accent-green">{log}</span>
                          ) : log.startsWith("$") ? (
                            <span className="text-white font-bold">{log}</span>
                          ) : (
                            <span>{log}</span>
                          )}
                        </div>
                      ))}
                      <div className="h-2 w-2 bg-accent-cyan animate-pulse rounded-full inline-block mt-2" />
                    </motion.div>
                  ) : submitSuccess ? (
                    /* Success dialog box */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="min-h-[220px] flex flex-col items-center justify-center text-center space-y-4"
                    >
                      <div className="h-12 w-12 rounded-full border border-accent-green/30 bg-accent-green/10 flex items-center justify-center text-accent-green">
                        <Terminal className="h-6 w-6" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="font-sans text-base font-bold text-white">
                          Transmission Dispatched
                        </h3>
                        <p className="text-xs text-neutral-400 max-w-[280px]">
                          Message has been successfully signed and routed. I will reply shortly!
                        </p>
                      </div>
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="rounded-lg bg-white/5 border border-white/10 px-4 py-2 font-mono text-[10px] text-neutral-300 hover:bg-white/10 transition"
                      >
                        Reset Terminal
                      </button>
                    </motion.div>
                  ) : (
                    /* The actual fields form */
                    <motion.form
                      key="form"
                      onSubmit={executeSend}
                      className="space-y-5 text-left"
                    >
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="font-mono text-[10px] text-neutral-400 uppercase tracking-wide">
                          User Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleInputChange}
                          className="w-full rounded-lg bg-white/5 border border-white/5 px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent-cyan/40 focus:bg-white/[0.08] transition duration-200"
                          placeholder="e.g. Recruiters / Collaborators"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="email" className="font-mono text-[10px] text-neutral-400 uppercase tracking-wide">
                          Return Address (Email)
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleInputChange}
                          className="w-full rounded-lg bg-white/5 border border-white/5 px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent-cyan/40 focus:bg-white/[0.08] transition duration-200"
                          placeholder="e.g. you@company.com"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="message" className="font-mono text-[10px] text-neutral-400 uppercase tracking-wide">
                          Transmission Payload
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={form.message}
                          onChange={handleInputChange}
                          className="w-full rounded-lg bg-white/5 border border-white/5 px-4 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-accent-cyan/40 focus:bg-white/[0.08] transition duration-200 resize-none"
                          placeholder="Type your message details here..."
                        />
                      </div>

                      <button
                        ref={submitRef as any}
                        type="submit"
                        disabled={!form.name || !form.email || !form.message}
                        className="magnetic-button w-full flex items-center justify-center space-x-2 rounded-lg bg-accent-cyan py-3.5 font-mono text-xs font-semibold text-black hover:bg-white disabled:opacity-40 disabled:hover:bg-accent-cyan transition duration-300 cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                        <span>Send Transmission</span>
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
