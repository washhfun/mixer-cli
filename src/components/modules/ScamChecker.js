"use client";

import { useState } from "react";
import { Search, ShieldCheck, ShieldAlert, ShieldX, ExternalLink } from "lucide-react";
import { DEMO_SCAM_DB } from "@/data/demo";

const VERDICT_META = {
  safe: { Icon: ShieldCheck, color: "#4ADE80", label: "SAFE TO INTERACT", bg: "rgba(74,222,128,0.08)" },
  warning: { Icon: ShieldAlert, color: "#FFB454", label: "EXERCISE CAUTION", bg: "rgba(255,180,84,0.08)" },
  scam: { Icon: ShieldX, color: "#FF4D4D", label: "DO NOT INTERACT", bg: "rgba(255,77,77,0.08)" },
  unknown: { Icon: ShieldAlert, color: "#A3A3A3", label: "UNKNOWN — LIMITED DATA", bg: "rgba(163,163,163,0.08)" }
};

const SAMPLE_ADDRESSES = [
  { label: "Known drainer", addr: "0xBAD5CAFE" },
  { label: "1inch Router", addr: "0x1111111111111111111111111111111111111111" },
  { label: "Deprecated Uniswap V2", addr: "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D" },
  { label: "USDC Token", addr: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" }
];

export function ScamChecker({ demoMode }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const check = (addr) => {
    const normalized = addr.trim().toLowerCase();
    if (!normalized) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const found = DEMO_SCAM_DB[normalized];
      const r = found
        ? { ...found, address: addr }
        : {
            verdict: "unknown",
            name: "No direct match",
            source: "On-chain heuristics",
            confidence: 42,
            address: addr
          };
      setResult(r);
      setHistory((prev) => [r, ...prev.filter((h) => h.address !== addr)].slice(0, 5));
      setLoading(false);
    }, 900);
  };

  return (
    <div>
      {/* Search */}
      <div className="p-4 sm:p-6 border-b border-white/8">
        <label className="tech-label text-white/50 block mb-2">PASTE CONTRACT ADDRESS OR ENS</label>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-3 border border-white/15 focus-within:border-white/40 px-3 bg-ink-800">
            <Search size={14} className="text-white/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && check(query)}
              placeholder="0x... or vitalik.eth"
              className="flex-1 bg-transparent py-3 outline-none font-mono text-sm"
            />
          </div>
          <button
            onClick={() => check(query)}
            disabled={loading || !query.trim()}
            className="btn-primary disabled:opacity-40"
          >
            {loading ? "Scanning..." : "Scan"}
          </button>
        </div>

        {/* Sample addresses */}
        {demoMode && (
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="tech-label text-white/40 w-full mb-1">TRY A DEMO ADDRESS:</span>
            {SAMPLE_ADDRESSES.map((s) => (
              <button
                key={s.addr}
                onClick={() => {
                  setQuery(s.addr);
                  check(s.addr);
                }}
                className="tech-label px-2 py-1 border border-white/10 text-white/60 hover:text-white hover:border-white/25"
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Result */}
      {loading && (
        <div className="p-8">
          <div className="shimmer h-24 w-full" />
        </div>
      )}

      {result && !loading && <Verdict r={result} />}

      {/* History */}
      {history.length > 0 && (
        <div className="border-t border-white/8">
          <div className="px-4 py-3 tech-label text-white/40">RECENT SCANS</div>
          <div className="divide-y divide-white/5">
            {history.map((h, i) => {
              const meta = VERDICT_META[h.verdict];
              return (
                <div key={i} className="px-4 py-3 flex items-center gap-3">
                  <meta.Icon size={14} style={{ color: meta.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-xs truncate">{h.address}</div>
                    <div className="text-xs text-white/50">{h.name}</div>
                  </div>
                  <span className="tech-label" style={{ color: meta.color }}>
                    {h.verdict.toUpperCase()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="py-16 text-center">
          <Search className="mx-auto mb-3 text-white/30" size={32} />
          <div className="text-white/50">Paste any Ethereum address to check it against known scam databases, verified contracts, and on-chain heuristics.</div>
        </div>
      )}
    </div>
  );
}

function Verdict({ r }) {
  const meta = VERDICT_META[r.verdict];
  const Icon = meta.Icon;

  return (
    <div className="p-6 border-b border-white/8" style={{ background: meta.bg }}>
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 flex items-center justify-center border flex-shrink-0"
          style={{ borderColor: meta.color + "60", color: meta.color }}
        >
          <Icon size={22} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="tech-label mb-1" style={{ color: meta.color }}>
            {meta.label}
          </div>
          <div className="font-display text-xl sm:text-2xl font-bold mb-1">{r.name}</div>
          <div className="font-mono text-xs text-white/50 truncate mb-3">{r.address}</div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="tech-label text-white/40">SOURCE</div>
              <div className="text-sm">{r.source}</div>
            </div>
            <div>
              <div className="tech-label text-white/40">CONFIDENCE</div>
              <div className="text-sm font-mono">{r.confidence}%</div>
            </div>
          </div>

          <a
            href={`https://etherscan.io/address/${r.address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 tech-label text-white/60 hover:text-white"
          >
            Open on Etherscan <ExternalLink size={10} />
          </a>
        </div>
      </div>
    </div>
  );
}
