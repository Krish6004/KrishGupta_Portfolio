"use client";

import { useRouter } from "next/navigation";
import { Terminal, ShieldAlert } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#02050e] text-white flex flex-col justify-center items-center p-6 font-mono select-none relative">
      {/* Scanline pattern */}
      <div className="pointer-events-none absolute inset-0 scanlines opacity-[0.15]" />

      <div className="w-full max-w-md glass-panel rounded-2xl overflow-hidden shadow-2xl relative border-red-500/20">
        
        {/* Terminal Header */}
        <div className="flex items-center space-x-2 bg-white/[0.02] border-b border-white/5 px-5 py-3 select-none">
          <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest ml-3">
            Error_Core.exe
          </span>
        </div>

        {/* Terminal Body */}
        <div className="p-8 text-center space-y-6">
          <div className="flex justify-center text-[#ff3366]">
            <ShieldAlert className="h-14 w-14 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-white tracking-wider">
              404
            </h1>
            <p className="text-xs uppercase tracking-widest text-[#ff3366] font-bold">
              [ ERROR ]: MISSION_NOT_FOUND
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-left text-[11px] text-neutral-400 leading-relaxed font-mono">
            <p className="text-white font-semibold mb-1">&gt; sys.locate_target()</p>
            <p>Scanning address directories...</p>
            <p className="text-red-400">Target route index: NULL (unresolved)</p>
            <p>Access sequence aborted. Process killed.</p>
          </div>

          <button
            onClick={() => router.push("/")}
            className="w-full flex items-center justify-center space-x-2 rounded-lg bg-[#ff3366] py-3 font-mono text-xs font-semibold text-white hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 cursor-pointer"
          >
            <Terminal className="h-4 w-4" />
            <span>Return to Core OS</span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 text-[9px] text-neutral-600 uppercase tracking-widest">
        Krish AI OS [Error code: 0x404]
      </div>
    </div>
  );
}
