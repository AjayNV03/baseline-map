"use client";

import { useState } from "react";

interface TopbarProps {
  stationCount: number;
  dataSource: string;
  isLoading: boolean;
  isPanelOpen: boolean;
  onTogglePanel: () => void;
  totalDatasetCount?: number;
}

export function Topbar({
  stationCount,
  dataSource,
  isLoading,
  isPanelOpen,
  onTogglePanel,
  totalDatasetCount = 0,
}: TopbarProps) {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-14 bg-[#030712]/70 backdrop-blur-xl border-b border-amber-500/20 flex items-center px-5 gap-3 z-40">
        {/* Brand & New Cinematic Heading */}
        <div className="flex items-center gap-3">
          <div
            className={`w-2.5 h-2.5 rounded-full ${
              isLoading
                ? "bg-amber-300 animate-pulse"
                : "bg-amber-500 animate-pulse-glow"
            }`}
          />
          <div>
            <h1 className="text-xs sm:text-sm font-bold tracking-[0.18em] text-amber-400 uppercase">
              VOLTSTREAM // GLOBAL EV GRID COMMAND
            </h1>
            <p className="text-[10px] font-mono text-slate-400 hidden md:block">
              THEME: VOLTSTREAM COMMAND · SPATIAL INTELLIGENCE LAYER
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="ml-auto flex items-center gap-2.5">
          {isLoading ? (
            <span className="font-mono text-[10px] border border-amber-500/60 text-amber-400 px-2.5 py-1 rounded-md tracking-widest">
              SYNCING...
            </span>
          ) : (
            <span className="font-mono text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-md hidden sm:inline-block">
              {stationCount.toLocaleString()} nodes in view
            </span>
          )}

          <span className="font-mono text-[10px] border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 px-2 py-1 rounded-md tracking-widest hidden lg:inline-block">
            {dataSource === "OpenChargeMap" ? "OCM LIVE" : "DATASET"}
          </span>

          {/* Toggle Intelligence Panel Button */}
          <button
            onClick={onTogglePanel}
            className={`font-mono text-[11px] px-3 py-1.5 rounded-lg border transition cursor-pointer ${
              isPanelOpen
                ? "bg-amber-500 text-slate-950 font-semibold border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                : "bg-[#080D16]/90 text-amber-400 border-amber-500/40 hover:border-amber-400"
            }`}
          >
            {isPanelOpen ? "HIDE INTEL" : "GRID INTEL"}
          </button>

          {/* Sleek (i) Metadata Modal Trigger */}
          <button
            onClick={() => setIsAboutOpen(true)}
            title="System Metadata & Architect Info"
            aria-label="About and Metadata"
            className="w-8 h-8 rounded-full border border-amber-500/50 bg-[#080D16]/90 text-amber-400 hover:bg-amber-500 hover:text-slate-950 font-serif italic font-bold text-sm flex items-center justify-center transition shadow-[0_0_10px_rgba(245,158,11,0.25)] cursor-pointer"
          >
            i
          </button>
        </div>
      </header>

      {/* About / Metadata Modal */}
      {isAboutOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-slide-in"
          onClick={() => setIsAboutOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#080D16] border border-amber-500/40 rounded-2xl p-6 shadow-[0_0_40px_rgba(245,158,11,0.2)] text-slate-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-800 pb-4 mb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400 uppercase">
                  SYSTEM METADATA & ARCHITECT SIGNATURE
                </p>
                <h2 className="text-lg font-bold text-white mt-1">
                  VoltStream // Global EV Grid Command
                </h2>
              </div>
              <button
                onClick={() => setIsAboutOpen(false)}
                className="w-7 h-7 rounded-lg border border-slate-700 text-slate-400 hover:text-amber-400 hover:border-amber-500 flex items-center justify-center text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-[#030712] border border-slate-800/90 rounded-xl p-3.5">
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">ARCHITECT / DEVELOPER</span>
                  <span className="text-amber-400 font-semibold text-sm">Ajay N Vijayan</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">BATCH & TRACK</span>
                  <span className="text-white font-medium">Real Rails — Batch 7 (Level 2)</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">CINEMATIC THEME</span>
                  <span className="text-amber-300 font-medium">VoltStream Command (Amber)</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">VERSION</span>
                  <span className="text-slate-200 font-mono">v2.0 — Phase 0 Rail</span>
                </div>
              </div>

              <div className="bg-[#030712] border border-slate-800/90 rounded-xl p-3.5 space-y-2">
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">TECHNOLOGY STACK</span>
                  <span className="text-slate-200">
                    Next.js 16, React 19, TypeScript, Tailwind CSS, MapLibre GL, FastAPI, Pandas
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">DATASET SUMMARY</span>
                  <span className="text-slate-200">
                    OpenChargeMap Global EV Infrastructure ({totalDatasetCount.toLocaleString()} indexed charging stations)
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block font-mono text-[10px]">PURPOSE & TRANSFORMATION</span>
                  <span className="text-slate-300 leading-relaxed">
                    Upgraded from a static 70/30 split dashboard into a 100% full-screen spatial command interface with click-triggered slide-over station telemetry and preserved FastAPI filtering pipelines.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Designed and transformed by: Ajay N Vijayan</span>
              <button
                onClick={() => setIsAboutOpen(false)}
                className="px-3.5 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
