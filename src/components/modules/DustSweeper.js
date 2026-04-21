"use client";

import { useMemo, useState } from "react";
import { Wind, Flame, ArrowRightLeft, Check } from "lucide-react";
import { DEMO_DUST } from "@/data/demo";

export function DustSweeper({ demoMode }) {
  const [dust, setDust] = useState(demoMode ? DEMO_DUST : []);
  const [selected, setSelected] = useState(new Set());
  const [mode, setMode] = useState("swap"); // swap | burn
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const totalValue = useMemo(() => dust.reduce((s, d) => s + d.usdValue, 0), [dust]);
  const selectedValue = useMemo(
    () => dust.filter((d) => selected.has(d.id)).reduce((s, d) => s + d.usdValue, 0),
    [dust, selected]
  );

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === dust.length) setSelected(new Set());
    else setSelected(new Set(dust.map((d) => d.id)));
  };

  const handleSweep = () => {
    setProcessing(true);
    setTimeout(() => {
      setDust((prev) => prev.filter((d) => !selected.has(d.id)));
      setSelected(new Set());
      setProcessing(false);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    }, 1600);
  };

  return (
    <div>
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 border-b border-white/8">
        <StatCell label="DUST TOKENS" value={dust.length} />
        <StatCell label="TOTAL VALUE" value={`$${totalValue.toFixed(2)}`} />
        <StatCell label="SELECTED" value={`$${selectedValue.toFixed(2)}`} highlight />
      </div>

      {/* Controls */}
      <div className="p-4 border-b border-white/8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="tech-label text-white/40">METHOD:</span>
          <button
            onClick={() => setMode("swap")}
            className={`tech-label px-3 py-1.5 border flex items-center gap-1.5 ${
              mode === "swap" ? "bg-white text-ink-900 border-white" : "border-white/15 text-white/60"
            }`}
            style={mode === "swap" ? { color: "#050505" } : undefined}
          >
            <ArrowRightLeft size={12} /> SWAP TO ETH
          </button>
          <button
            onClick={() => setMode("burn")}
            className={`tech-label px-3 py-1.5 border flex items-center gap-1.5 ${
              mode === "burn" ? "bg-white text-ink-900 border-white" : "border-white/15 text-white/60"
            }`}
            style={mode === "burn" ? { color: "#050505" } : undefined}
          >
            <Flame size={12} /> BURN
          </button>
        </div>

        <button
          onClick={toggleAll}
          className="tech-label text-white/60 hover:text-white underline underline-offset-4"
        >
          {selected.size === dust.length && dust.length > 0 ? "Deselect all" : "Select all"}
        </button>
      </div>

      {/* List */}
      <div className="divide-y divide-white/5">
        {dust.length === 0 && (
          <div className="py-16 text-center">
            <Check className="mx-auto mb-3 text-signal-green" size={32} />
            <div className="font-display text-xl mb-1">Wallet swept clean</div>
            <div className="text-sm text-white/50">No dust tokens remaining.</div>
          </div>
        )}

        {dust.map((d) => {
          const isSelected = selected.has(d.id);
          return (
            <button
              key={d.id}
              onClick={() => toggle(d.id)}
              className={`w-full p-4 flex items-center gap-4 transition-colors text-left ${
                isSelected ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
              }`}
            >
              <div
                className={`w-5 h-5 border flex items-center justify-center flex-shrink-0 ${
                  isSelected ? "bg-white border-white" : "border-white/30"
                }`}
              >
                {isSelected && <Check size={12} className="text-ink-900" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold">{d.token}</div>
                <div className="text-xs text-white/50 font-mono">{d.balance}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm">${d.usdValue.toFixed(3)}</div>
                <div className="tech-label text-white/40">USD VALUE</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Action */}
      {dust.length > 0 && (
        <div className="p-4 border-t border-white/8 flex items-center justify-between gap-4 flex-wrap">
          <div className="text-xs text-white/50">
            {selected.size > 0
              ? `${selected.size} selected · ~$${selectedValue.toFixed(2)} recoverable`
              : "Select tokens to sweep"}
          </div>
          <button
            onClick={handleSweep}
            disabled={selected.size === 0 || processing}
            className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {processing ? (
              "Processing..."
            ) : done ? (
              <><Check size={14} /> Done</>
            ) : (
              <><Wind size={14} /> {mode === "swap" ? "Sweep to ETH" : "Burn dust"}</>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

function StatCell({ label, value, highlight }) {
  return (
    <div className="p-4 border-r border-white/8 last:border-r-0">
      <div className="tech-label text-white/40">{label}</div>
      <div className={`font-display text-2xl font-bold mt-1 ${highlight ? "text-signal-green" : ""}`}>
        {value}
      </div>
    </div>
  );
}
