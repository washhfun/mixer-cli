"use client";

import { useState } from "react";
import { Flame, AlertTriangle, Zap, Shield, CheckCircle2 } from "lucide-react";
import { DEMO_GAS_STATS } from "@/data/demo";

export function GasDashboard({ demoMode }) {
  const [mevProtected, setMevProtected] = useState(false);
  const [toggling, setToggling] = useState(false);

  const stats = demoMode
    ? DEMO_GAS_STATS
    : {
        totalSpent: 0,
        totalSpentUsd: 0,
        avgGasPrice: 0,
        currentGasPrice: 0,
        wastedOnFailed: 0,
        wastedOnFailedUsd: 0,
        mevLoss: 0,
        mevLossUsd: 0,
        recommendation: "Connect wallet to analyze gas history"
      };

  const toggleMev = () => {
    setToggling(true);
    setTimeout(() => {
      setMevProtected((v) => !v);
      setToggling(false);
    }, 900);
  };

  return (
    <div>
      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/8">
        <StatCell label="TOTAL SPENT" value={`${stats.totalSpent.toFixed(3)} ETH`} sub={`$${stats.totalSpentUsd.toFixed(2)}`} />
        <StatCell label="AVG GWEI" value={stats.avgGasPrice} />
        <StatCell label="WASTED / FAILED" value={`${stats.wastedOnFailed.toFixed(3)} ETH`} sub={`$${stats.wastedOnFailedUsd.toFixed(2)}`} highlight="#FFB454" />
        <StatCell label="MEV LOSS EST." value={`${stats.mevLoss.toFixed(3)} ETH`} sub={`$${stats.mevLossUsd.toFixed(2)}`} highlight="#FF4D4D" />
      </div>

      {/* Current gas gauge */}
      <div className="p-6 border-b border-white/8">
        <div className="flex items-center gap-3 mb-4">
          <Flame size={14} className="text-signal-amber" />
          <span className="tech-label">CURRENT NETWORK · ETHEREUM MAINNET</span>
        </div>
        <div className="flex items-end gap-6 flex-wrap">
          <div>
            <div className="font-display text-5xl font-bold">{stats.currentGasPrice}</div>
            <div className="tech-label text-white/50">GWEI</div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <div className="h-2 bg-ink-700 relative overflow-hidden">
              <div
                className="h-full"
                style={{
                  width: `${Math.min(100, (stats.currentGasPrice / 100) * 100)}%`,
                  background: stats.currentGasPrice < 30 ? "#4ADE80" : stats.currentGasPrice < 60 ? "#FFB454" : "#FF4D4D"
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-white/40 mt-1 font-mono">
              <span>LOW</span>
              <span>MED</span>
              <span>HIGH</span>
            </div>
          </div>
          <div className="text-right">
            <div className="tech-label text-white/50">VS AVG</div>
            <div className={`font-display text-xl ${stats.currentGasPrice < stats.avgGasPrice ? "text-signal-green" : "text-signal-red"}`}>
              {stats.currentGasPrice < stats.avgGasPrice ? "↓" : "↑"} {Math.abs(stats.currentGasPrice - stats.avgGasPrice)}
            </div>
          </div>
        </div>
      </div>

      {/* MEV protection toggle */}
      <div className="p-6 border-b border-white/8">
        <div className="flex items-start gap-4 flex-wrap">
          <div className="flex-1 min-w-[240px]">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={16} className={mevProtected ? "text-signal-green" : "text-white/40"} />
              <span className="tech-label">MEV PROTECTION</span>
              {mevProtected && (
                <span className="tech-label px-2 py-0.5 text-signal-green border border-signal-green/40">ACTIVE</span>
              )}
            </div>
            <div className="font-display text-xl mb-2">Flashbots Protect RPC</div>
            <p className="text-sm text-white/60 max-w-md">
              Route your transactions through a private mempool to avoid front-running and sandwich attacks. Recommended for swaps over $500.
            </p>
          </div>
          <button
            onClick={toggleMev}
            disabled={toggling}
            className={`${mevProtected ? "btn-ghost" : "btn-primary"} disabled:opacity-40 flex items-center gap-2`}
          >
            {toggling ? (
              "Configuring..."
            ) : mevProtected ? (
              <><CheckCircle2 size={14} /> Protected</>
            ) : (
              <><Zap size={14} /> Enable protection</>
            )}
          </button>
        </div>
      </div>

      {/* Recommendation */}
      <div className="p-6 flex items-start gap-3">
        <AlertTriangle size={16} className="text-signal-amber flex-shrink-0 mt-1" />
        <div>
          <div className="tech-label text-signal-amber mb-1">RECOMMENDATION</div>
          <div className="text-sm text-white/70">{stats.recommendation}</div>
        </div>
      </div>
    </div>
  );
}

function StatCell({ label, value, sub, highlight }) {
  return (
    <div className="p-4 border-r border-white/8 last:border-r-0 border-b border-white/8 lg:border-b-0">
      <div className="tech-label text-white/40">{label}</div>
      <div className="font-display text-2xl font-bold mt-1" style={highlight ? { color: highlight } : undefined}>
        {value}
      </div>
      {sub && <div className="text-xs text-white/40 font-mono mt-0.5">{sub}</div>}
    </div>
  );
}
