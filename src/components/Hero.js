"use client";

import { ArrowDown } from "lucide-react";
import { useAccount } from "wagmi";

export function Hero({ demoMode, onToggleDemo }) {
  const { isConnected } = useAccount();

  return (
    <section className="relative overflow-hidden border-b border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3">
              <div className="h-px w-12 bg-white/30" />
              <span className="tech-label">ETHEREUM · MAINNET + L2</span>
            </div>

            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              Wash your<br />
              <span className="text-white/50">wallet</span><br />
              <span className="relative inline-block">
                clean.
                <span className="absolute -right-4 top-2 w-2 h-2 bg-signal-green animate-pulse" />
              </span>
            </h1>

            <p className="font-body text-lg sm:text-xl text-white/60 max-w-xl leading-relaxed">
              An all-in-one toolkit for Ethereum wallet hygiene. Revoke risky approvals, sweep dust tokens,
              hide spam NFTs, audit your transaction history, and protect against MEV — all from one place.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  const el = document.getElementById("dashboard");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary"
              >
                {isConnected || demoMode ? "Open Dashboard" : "Try Demo"} →
              </button>
              {!demoMode && !isConnected && (
                <button onClick={onToggleDemo} className="btn-ghost">
                  Preview with demo data
                </button>
              )}
            </div>

            {/* Feature strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 pt-6 border-t border-white/8">
              {[
                ["01", "Revoke approvals"],
                ["02", "Sweep dust"],
                ["03", "Hide spam NFTs"],
                ["04", "Tx history"],
                ["05", "Scam check"],
                ["06", "Gas & MEV"]
              ].map(([num, label]) => (
                <div key={num} className="flex items-baseline gap-2">
                  <span className="tech-label text-white/40">{num}</span>
                  <span className="text-sm text-white/80">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: decorative schematic */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Rotating rings */}
              <div className="absolute inset-0 rounded-full border border-white/10" style={{ animation: "spin 60s linear infinite" }} />
              <div className="absolute inset-8 rounded-full border border-white/8 border-dashed" style={{ animation: "spin 40s linear infinite reverse" }} />
              <div className="absolute inset-16 rounded-full border border-white/10" />
              <div className="absolute inset-24 rounded-full border border-white/8 border-dashed" />

              {/* Center logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="180" height="180" viewBox="0 0 64 64" className="text-white">
                  <path
                    d="M 32 8 A 12 12 0 0 1 44 20 L 44 32 L 32 32 A 12 12 0 0 0 20 44 L 20 32 A 12 12 0 0 1 32 20 Z"
                    fill="currentColor" opacity="0.95"
                  />
                  <path
                    d="M 32 56 A 12 12 0 0 1 20 44 L 20 32 L 32 32 A 12 12 0 0 0 44 20 L 44 32 A 12 12 0 0 1 32 44 Z"
                    fill="currentColor" opacity="0.95"
                  />
                </svg>
              </div>

              {/* Crosshair overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />
              </div>

              {/* Technical markers */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 tech-label bg-ink-900 px-2">N</div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 tech-label bg-ink-900 px-2">S</div>
              <div className="absolute left-0 top-1/2 -translate-y-1/2 tech-label bg-ink-900 px-2">W</div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 tech-label bg-ink-900 px-2">E</div>
            </div>

            {/* Stats beneath */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="surface p-4">
                <div className="tech-label">APPROVALS DRAINED</div>
                <div className="font-display text-2xl mt-1">$2.1B+</div>
                <div className="text-xs text-white/40 mt-1">industry loss 2020–2025</div>
              </div>
              <div className="surface p-4">
                <div className="tech-label">WALLETS AT RISK</div>
                <div className="font-display text-2xl mt-1">1 in 4</div>
                <div className="text-xs text-white/40 mt-1">active wallets</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex items-center gap-3 text-white/40">
          <ArrowDown size={14} className="animate-bounce" />
          <span className="tech-label">SCROLL TO DIAGNOSTICS</span>
        </div>
      </div>
    </section>
  );
}
