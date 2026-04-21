"use client";

import { useState } from "react";
import { Eye, EyeOff, Flame, Check, AlertOctagon } from "lucide-react";
import { DEMO_SPAM_NFTS } from "@/data/demo";

const RISK_META = {
  phishing: { label: "PHISHING", color: "#FF4D4D" },
  scam: { label: "SCAM", color: "#FF4D4D" },
  impersonation: { label: "IMPERSONATION", color: "#FFB454" }
};

export function SpamNFTHider({ demoMode }) {
  const [items, setItems] = useState(demoMode ? DEMO_SPAM_NFTS : []);
  const [hidden, setHidden] = useState(new Set());
  const [processing, setProcessing] = useState(null);

  const hideItem = (id) => {
    setProcessing(id);
    setTimeout(() => {
      setHidden((prev) => new Set(prev).add(id));
      setProcessing(null);
    }, 800);
  };

  const burnItem = (id) => {
    setProcessing(id);
    setTimeout(() => {
      setItems((prev) => prev.filter((n) => n.id !== id));
      setProcessing(null);
    }, 1200);
  };

  const hideAll = () => {
    setProcessing("all");
    setTimeout(() => {
      setHidden(new Set(items.map((i) => i.id)));
      setProcessing(null);
    }, 1200);
  };

  return (
    <div>
      {/* Banner */}
      <div className="p-4 border-b border-white/8 flex items-center gap-3 bg-signal-red/5">
        <AlertOctagon size={16} className="text-signal-red flex-shrink-0" />
        <div className="text-xs text-white/70 flex-1">
          <strong className="text-signal-red">Do not interact with these NFTs.</strong> Clicking links or attempting to transfer them can drain your wallet.
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 border-b border-white/8">
        <StatCell label="DETECTED" value={items.length} />
        <StatCell label="HIDDEN" value={hidden.size} />
        <StatCell label="VISIBLE" value={items.length - hidden.size} highlight />
      </div>

      {/* Grid */}
      <div className="p-4">
        {items.length === 0 ? (
          <div className="py-16 text-center">
            <Check className="mx-auto mb-3 text-signal-green" size={32} />
            <div className="font-display text-xl mb-1">Collection clean</div>
            <div className="text-sm text-white/50">No spam NFTs detected.</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((nft) => {
              const meta = RISK_META[nft.risk] || RISK_META.scam;
              const isHidden = hidden.has(nft.id);
              const isProcessing = processing === nft.id || processing === "all";

              return (
                <div
                  key={nft.id}
                  className={`border transition-all relative overflow-hidden ${
                    isHidden
                      ? "border-white/5 opacity-30"
                      : "border-white/10 hover:border-white/25"
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="aspect-square bg-ink-700 flex items-center justify-center text-6xl relative overflow-hidden">
                    <div className="absolute inset-0 bp-grid-fine opacity-30" />
                    <div className="relative grayscale">{nft.image}</div>
                    {isHidden && (
                      <div className="absolute inset-0 bg-ink-900/80 flex items-center justify-center">
                        <EyeOff size={24} className="text-white/40" />
                      </div>
                    )}
                    <div className="absolute top-2 left-2 tech-label px-2 py-1" style={{ color: meta.color, background: "rgba(5,5,5,0.8)", border: `1px solid ${meta.color}40` }}>
                      {meta.label}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-3">
                    <div className="font-display font-semibold text-sm truncate">{nft.name}</div>
                    <div className="text-xs text-white/50 truncate">{nft.collection}</div>
                    <div className="text-xs text-white/40 mt-2 line-clamp-2">{nft.reason}</div>

                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => hideItem(nft.id)}
                        disabled={isHidden || isProcessing}
                        className="flex-1 tech-label px-2 py-1.5 border border-white/15 text-white/70 hover:text-white hover:border-white/30 disabled:opacity-40 flex items-center justify-center gap-1"
                      >
                        <EyeOff size={10} /> HIDE
                      </button>
                      <button
                        onClick={() => burnItem(nft.id)}
                        disabled={isProcessing}
                        className="flex-1 tech-label px-2 py-1.5 border border-signal-red/40 text-signal-red hover:bg-signal-red/10 disabled:opacity-40 flex items-center justify-center gap-1"
                      >
                        <Flame size={10} /> BURN
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bulk actions */}
      {items.length > 0 && hidden.size < items.length && (
        <div className="p-4 border-t border-white/8 flex items-center justify-between gap-4 flex-wrap">
          <div className="text-xs text-white/50">
            Hide is free (local filter). Burn sends the NFT to 0x…dEaD and costs gas.
          </div>
          <button onClick={hideAll} disabled={processing === "all"} className="btn-ghost disabled:opacity-40 flex items-center gap-2">
            <EyeOff size={14} /> Hide all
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
      <div className={`font-display text-2xl font-bold mt-1 ${highlight ? "text-signal-amber" : ""}`}>
        {value}
      </div>
    </div>
  );
}
