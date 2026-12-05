"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal, Shield, Award, Sparkles, X } from "lucide-react";
import confetti from "canvas-confetti";
import { portfolioConfig } from "@/data/portfolioConfig";

interface CommandLog {
  command: string;
  output: React.ReactNode;
}

// Available terminal commands for validation and autocomplete
const COMMANDS = [
  "help", "about", "projects", "skills", "education", "experience",
  "resume", "github", "linkedin", "certificates", "contact",
  "clear", "whoami", "pwd", "cat resume", "cat about", "tree", "history",
  "date", "time", "neofetch", "mission", "future", "ai", "matrix",
  "sudo hire krish", "coffee", "hackathon", "konami", "home", "exit"
];

// Matrix rain subcomponent taking over the viewport
function MatrixRain({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1203456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const alphabet = katakana.split("");

    const fontSize = 16;
    const columns = canvas.width / fontSize;

    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    let animationFrameId: number;

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00FF94"; // matrix green
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[2000] bg-black select-none">
      <canvas ref={canvasRef} className="block h-full w-full" />
      <button
        onClick={onClose}
        className="absolute top-6 right-6 flex items-center space-x-2 rounded border border-[#00FF94]/30 bg-black/60 px-3 py-1.5 font-mono text-xs text-[#00FF94] hover:bg-[#00FF94] hover:text-black transition"
      >
        <X className="h-4 w-4" />
        <span>Exit Matrix (ESC)</span>
      </button>
    </div>
  );
}

export default function TerminalPage() {
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [inputVal, setInputVal] = useState("");
  const [logs, setLogs] = useState<CommandLog[]>([]);
  const [showMatrix, setShowMatrix] = useState(false);
  const router = useRouter();

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize terminal welcome log
  useEffect(() => {
    setLogs([
      {
        command: "system.init()",
        output: (
          <div className="font-mono text-neutral-400 space-y-2.5">
            <pre className="text-accent-cyan leading-none font-bold text-[10px] sm:text-xs">
{`   __  ___  ___  _ ____ _  __   ___   ____    ____  ____
  / /_/ _ \\/ _ \\/ / __// |/ /  / _ | /  _/   / __ \\/ __/
 / __/ , _/ // / /\\ \\ /    /  / __ |_/ /    / /_/ /\\ \\  
/_/ /_/|_|\\___/_/___//_/|_/  /_/ |_/___/    \\____/___/  
`}
            </pre>
            <p>Welcome to KRISH AI OS v2.0 - Retro Linux Terminal Terminal Shell.</p>
            <p>Type <span className="text-accent-cyan font-bold">help</span> to list the catalog of support operations, or <span className="text-accent-purple font-bold">exit</span> to return to the dashboard.</p>
          </div>
        ),
      },
    ]);
  }, []);

  // Scroll to bottom on updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Keep input focused
  const focusInput = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    focusInput();
  }, []);

  // Autocomplete command matching prefix on Tab key
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMANDS.find((cmd) => cmd.startsWith(inputVal.toLowerCase().trim()));
      if (match) {
        setInputVal(match);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInputVal(history[newIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (history.length === 0) return;
      const newIndex = historyIndex === -1 ? -1 : historyIndex + 1;
      if (newIndex >= history.length || newIndex === -1) {
        setHistoryIndex(-1);
        setInputVal("");
      } else {
        setHistoryIndex(newIndex);
        setInputVal(history[newIndex]);
      }
    }
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    // Track command history
    const updatedHistory = [...history, cmd];
    setHistory(updatedHistory);
    setHistoryIndex(-1);
    setInputVal("");

    const normalizedCmd = cmd.toLowerCase();

    // Command executor
    let output: React.ReactNode = null;

    if (normalizedCmd === "clear") {
      setLogs([]);
      return;
    }

    if (normalizedCmd === "help") {
      output = (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs text-neutral-400">
          {COMMANDS.filter(c => c !== "system.init()").map(c => (
            <span key={c} className="text-accent-cyan">&gt; {c}</span>
          ))}
        </div>
      );
    } else if (normalizedCmd === "about" || normalizedCmd === "cat about") {
      output = (
        <p className="text-neutral-300 max-w-xl">
          Krish Gupta is an AI & Machine Learning student completing B.Tech in CSE (Artificial Intelligence). Dedicated to deploying semantic search matrices, statistical classifiers, and modern web software stacks.
        </p>
      );
    } else if (normalizedCmd === "whoami") {
      output = (
        <pre className="text-accent-purple leading-tight font-bold text-[8px] sm:text-xs">
{`      _     _ ____  _ _____ ____
     / \\   / / __ \\/ / ___// __ \\
    / _ \\ / / /_/ / /\\ \\  / /_/ /
   / ___ \\_/ _, _/ /__\\ \\/ __  /
  /_/   \\_/_/ |_/_/____/_/ /_/
`}
        </pre>
      );
    } else if (normalizedCmd === "projects") {
      output = (
        <div className="space-y-3">
          <p className="text-white font-semibold">Active Repository Projects:</p>
          <div className="space-y-1.5 font-mono text-xs text-neutral-400">
            <p>&gt; <span className="text-accent-cyan">docmind-ai</span>: Hybrid RAG platform (Dense + BM25 + RRF) with FastAPI, React, SQLite &amp; Gemini APIs.</p>
            <p>&gt; <span className="text-accent-cyan">know-your-market</span>: Financial market intelligence with EvolveGCN, PCMCI+, change point detection &amp; LLM explanations.</p>
            <p>&gt; <span className="text-accent-cyan">sharebox</span>: Secure cloud file-sharing platform with JWT, Cloudinary, QR sharing &amp; analytics (MERN).</p>
            <p>&gt; <span className="text-accent-cyan">coastal-guardian</span>: Marine pollution detection platform using CLIP, CNN, FastAPI &amp; geo-tagged maps.</p>
            <p>&gt; <span className="text-accent-cyan">smart-attendance</span>: Face recognition attendance system using OpenCV, Face Recognition, Flask &amp; liveness checks.</p>
          </div>
        </div>
      );
    } else if (normalizedCmd === "skills") {
      output = (
        <div className="space-y-2 text-neutral-300">
          <p><span className="text-white font-semibold">Languages:</span> Python, Java, Data Analysis, Data Engineering</p>
          <p><span className="text-white font-semibold">AI & ML:</span> Deep Learning, NLP, Scikit-Learn, PyTorch</p>
          <p><span className="text-white font-semibold">Web Tech:</span> Next.js, React, Node.js, Express, MongoDB, SQL</p>
          <p><span className="text-white font-semibold">Cloud & Dev:</span> Docker, Git, Firebase, Vercel</p>
        </div>
      );
    } else if (normalizedCmd === "pwd") {
      output = <p className="text-neutral-400">/home/krishgupta/desktop/Krish_Portfolio</p>;
    } else if (normalizedCmd === "tree") {
      output = (
        <pre className="text-neutral-400 font-mono text-xs leading-normal">
{`├── app/
│   ├── api/ (github)
│   ├── projects/ (id/page.tsx)
│   ├── blog/ (slug/page.tsx)
│   ├── dashboard/page.tsx
│   ├── now/page.tsx
│   └── layout.tsx
├── components/
│   ├── OS/ (Loader, CustomCursor, Background, Navbar)
│   └── Sections/ (Hero, About, Skills, Projects, Contact)
├── data/ (projects, skills, timeline, blog)
├── hooks/
└── styles/
`}
        </pre>
      );
    } else if (normalizedCmd === "history") {
      output = (
        <div className="space-y-1 text-neutral-400">
          {updatedHistory.map((h, i) => (
            <p key={i}>{i + 1}  {h}</p>
          ))}
        </div>
      );
    } else if (normalizedCmd === "date") {
      output = <p className="text-neutral-400">{new Date().toDateString()}</p>;
    } else if (normalizedCmd === "time") {
      output = <p className="text-neutral-400">{new Date().toLocaleTimeString()}</p>;
    } else if (normalizedCmd === "matrix") {
      setShowMatrix(true);
      output = <p className="text-accent-green">Initializing Matrix digital overlay...</p>;
    } else if (normalizedCmd === "coffee") {
      output = (
        <pre className="text-amber-500 leading-tight font-mono text-xs">
{`    (  )   (   )
     ) (    ) (
    (   )  (   )
  +------------+
  |            |--+
  |   KRISH    |  |
  |   AI-OS    |--+
  +------------+
   \\__________/
`}
        </pre>
      );
    } else if (normalizedCmd === "hackathon" || normalizedCmd === "certificates") {
      output = (
        <div className="space-y-2 text-neutral-300">
          <p className="flex items-center text-accent-green"><Trophy className="h-4 w-4 mr-2" /> Winner: AI Hackathon Innovation track (Oct 2025)</p>
          <p className="flex items-center text-accent-purple"><Award className="h-4 w-4 mr-2" /> Stanford Online ML credential (Jan 2025)</p>
          <p className="flex items-center text-accent-purple"><Award className="h-4 w-4 mr-2" /> DeepLearning.AI Specialization verification (Aug 2025)</p>
        </div>
      );
    } else if (normalizedCmd === "github") {
      window.open(`https://github.com/${portfolioConfig.github.username}`, "_blank");
      output = <p className="text-neutral-400">Redirecting to github.com/{portfolioConfig.github.username}...</p>;
    } else if (normalizedCmd === "linkedin") {
      window.open("https://linkedin.com/in/krish-gupta-488743330", "_blank");
      output = <p className="text-neutral-400">Redirecting to LinkedIn Profile...</p>;
    } else if (normalizedCmd === "resume" || normalizedCmd === "cat resume") {
      window.open("/resume.pdf", "_blank");
      output = <p className="text-neutral-400">Opening PDF document...</p>;
    } else if (normalizedCmd === "sudo hire krish") {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.5 },
        colors: ["#00FF94", "#00F5FF", "#7C3AED"],
      });
      output = (
        <div className="space-y-1.5 text-accent-green font-bold uppercase tracking-wider">
          <p className="flex items-center"><Shield className="h-5 w-5 mr-2 animate-bounce" /> [ SYSTEM REPORT ] SECURITY_ACCESS: BYPASSED</p>
          <p>CONFIRMED: EXCELLENT STRATEGIC OPTION DECISION.</p>
          <p>MESSAGE ROUTING CHANNELS INITIATING... CALL (127.0.0.1)</p>
        </div>
      );
    } else if (normalizedCmd === "neofetch") {
      output = (
        <div className="flex flex-col sm:flex-row gap-6 font-mono text-xs">
          <pre className="text-accent-cyan leading-none font-bold text-[8px] sm:text-xs">
{`   /\\_/\\
  ( o.o )
   > ^ <
 /       \\
|         |
 \\_______/
`}
          </pre>
          <div className="space-y-1 text-neutral-400 text-left">
            <p><span className="text-accent-cyan font-bold">krish@ai-os</span></p>
            <p>-----------------</p>
            <p><span className="text-white">OS:</span> Krish AI OS v2.0</p>
            <p><span className="text-white">HOST:</span> Vercel Serverless Edge Node</p>
            <p><span className="text-white">KERNEL:</span> NextJS-AppRouter-Hydrated</p>
            <p><span className="text-white">SHELL:</span> ReactJS-CustomClient</p>
            <p><span className="text-white">DE:</span> Glassmorphic-Desktop</p>
            <p><span className="text-white">WM:</span> Framer-Motion-Controller</p>
            <p><span className="text-white">UPTIME:</span> 24h/7d</p>
            <p><span className="text-white">MEMORY:</span> 512MB limit allocated</p>
          </div>
        </div>
      );
    } else if (normalizedCmd === "home" || normalizedCmd === "exit") {
      router.push("/");
      return;
    } else {
      output = <p className="text-[#ff3366]">bash: command not found: {cmd}. Type 'help' to audit options.</p>;
    }

    setLogs((prev) => [...prev, { command: cmd, output }]);
  };

  const handleTerminalClick = () => {
    focusInput();
  };

  return (
    <div
      onClick={handleTerminalClick}
      className="min-h-screen bg-[#02050e] text-white p-6 pt-24 font-mono text-xs select-text relative flex flex-col justify-between overflow-x-hidden"
    >
      {/* Dynamic Matrix Overlays */}
      {showMatrix && <MatrixRain onClose={() => setShowMatrix(false)} />}

      {/* Retro Scanline texture */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.12]" />

      <div className="max-w-4xl mx-auto w-full flex-grow space-y-6">
        {/* Terminal Header control panel */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2">
            <Terminal className="h-4.5 w-4.5 text-accent-cyan" />
            <span className="text-xs uppercase font-bold tracking-widest text-neutral-400">
              Terminal_Shell_Console
            </span>
          </div>

          <button
            onClick={() => router.push("/")}
            className="flex items-center space-x-2 text-neutral-500 hover:text-white transition font-mono text-[10px]"
          >
            <span>[ RETURN_HOME ]</span>
          </button>
        </div>

        {/* Console buffer logs list */}
        <div className="space-y-5 text-left">
          {logs.map((log, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center space-x-2 font-bold">
                <span className="text-accent-green">krish@ai-os:~$</span>
                <span>{log.command}</span>
              </div>
              <div className="pl-4 border-l border-white/5 pb-2">
                {log.output}
              </div>
            </div>
          ))}
        </div>

        {/* CLI Prompt Input Line */}
        <form onSubmit={handleCommandSubmit} className="flex items-center space-x-2.5 pt-2">
          <span className="text-accent-green font-bold shrink-0">krish@ai-os:~$</span>
          <div className="relative flex-grow flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onKeyDown={handleKeyDown}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-full bg-transparent text-white focus:outline-none caret-transparent"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            {/* Custom Blinking Caret relative cursor placement */}
            <span
              className="absolute h-3.5 w-2 bg-accent-cyan animate-pulse pointer-events-none"
              style={{
                left: `${inputVal.length * 7.2}px`, // approximate monospace step width mapping
              }}
            />
          </div>
        </form>

        {/* Invisible scrolling anchor target */}
        <div ref={terminalEndRef} />
      </div>

      <div className="max-w-4xl mx-auto w-full pt-8 text-neutral-600 font-mono text-[9px] uppercase tracking-wider flex justify-between select-none">
        <span>Press TAB to autocomplete</span>
        <span>Type 'exit' to close shell</span>
      </div>
    </div>
  );
}

// Support icons
function Trophy(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
      <path d="M12 2a6 6 0 0 1 6 6v3.5c0 1.66-1.34 3-3 3H9a3 3 0 0 1-3-3V8a6 6 0 0 1 6-6z" />
    </svg>
  );
}
