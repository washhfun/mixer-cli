"use client";

import { useMemo, useState } from "react";
import { ArrowRightLeft, Shield, Image, Layers, Send, AlertTriangle, ArrowUpRight, Download } from "lucide-react";
import { DEMO_TX_HISTORY } from "@/data/demo";

const TYPE_META = {
  swap: { label: "SWAP", Icon: ArrowRightLeft, color: "#60A5FA" },
  approval: { label: "APPROVAL", Icon: Shield, color: "#FFB454" },
  nft: { label: "NFT", Icon: Image, color: "#FAFAFA" },
  defi: { label: "DEFI", Icon: Layers, color: "#4ADE80" },
  transfer: { label: "TRANSFER", Icon: Send, color: "#FAFAFA" },
  bridge: { label: "BRIDGE", Icon: ArrowUpRight, color: "#60A5FA" },
  failed: { label: "FAILED", Icon: AlertTriangle, color: "#FF4D4D" }
};

const FILTER_OPTIONS = ["all", "swap", "approval", "nft", "defi", "transfer", "bridge", "failed"];

export function TxHistory({ demoMode }) {
  const [filter, setFilter] = useState("all");
  const [txs] = useState(demoMode ? DEMO_TX_HISTORY : []);

  const filtered = useMemo(() => {
    if (filter === "all") return txs;
    return txs.filter((t) => t.type === filter);
  }, [txs, filter]);

  const totalGas = useMemo(() => txs.reduce((s, t) => s + t.gas, 0), [txs]);
  const wasted = useMemo(() => txs.filter((t) => t.status === "failed").reduce((s, t) => s + t.gas, 0), [txs]);

  const exportCsv = () => {
    const rows = [["Date", "Type", "Label", "Protocol", "Gas (ETH)", "Status"]];
    filtered.forEach((t) => rows.push([t.date, t.type, t.label, t.protocol, t.gas, t.status]));
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "washh-tx-history.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 border-b border-white/8">
        <StatCell label="TRANSACTIONS" value={txs.length} />
        <StatCell label="GAS SPENT" value={`${totalGas.toFixed(4)} ETH`} />
        <StatCell label="WASTED ON FAILED" value={`${wasted.toFixed(4)} ETH`} highlight />
      </div>

      {/* Controls */}
      <div className="p-4 border-b border-white/8 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="tech-label text-white/40 flex-shrink-0">TYPE:</span>
        {FILTER_OPTIONS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`tech-label px-3 py-1.5 border flex-shrink-0 ${
              filter === f ? "bg-white text-ink-900 border-white" : "border-white/15 text-white/60"
            }`}
            style={filter === f ? { color: "#050505" } : undefined}
          >
            {f}
          </button>
        ))}
        <button onClick={exportCsv} className="tech-label px-3 py-1.5 border border-white/15 text-white/70 hover:text-white hover:border-white/30 ml-auto flex-shrink-0 flex items-center gap-1">
          <Download size={10} /> CSV
        </button>
      </div>

      {/* List */}
      <div className="divide-y divide-white/5">
        {filtered.length === 0 && (
          <div className="py-16 text-center text-white/40">No transactions for this filter.</div>
        )}
        {filtered.map((tx) => {
          const meta = TYPE_META[tx.type] || TYPE_META.transfer;
          const Icon = meta.Icon;
          return (
            <div key={tx.id} className="p-4 flex items-center gap-4 hover:bg-white/[0.02]">
              <div
                className="w-10 h-10 flex items-center justify-center border flex-shrink-0"
                style={{ borderColor: meta.color + "40", color: meta.color }}
              >
                <Icon size={14} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="tech-label px-2 py-0.5 border"
                    style={{ color: meta.color, borderColor: meta.color + "40" }}
                  >
                    {meta.label}
                  </span>
                  <span className="text-xs text-white/40 font-mono">{tx.date}</span>
                </div>
                <div className="mt-1 text-sm truncate">{tx.label}</div>
                <div className="text-xs text-white/50 font-mono">via {tx.protocol}</div>
              </div>
              <div className="text-right hidden sm:block">
                <div className="font-mono text-sm">{tx.gas.toFixed(4)} ETH</div>
                <div className="tech-label text-white/40">GAS</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatCell({ label, value, highlight }) {
  return (
    <div className="p-4 border-r border-white/8 last:border-r-0">
      <div className="tech-label text-white/40">{label}</div>
      <div className={`font-display text-2xl font-bold mt-1 ${highlight ? "text-signal-red" : ""}`}>
        {value}
      </div>
    </div>
  );
}
