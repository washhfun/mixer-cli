"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { ShieldAlert, Wind, Image, History, Search, Flame } from "lucide-react";
import { ApprovalRevoker } from "./modules/ApprovalRevoker";
import { DustSweeper } from "./modules/DustSweeper";
import { SpamNFTHider } from "./modules/SpamNFTHider";
import { TxHistory } from "./modules/TxHistory";
import { ScamChecker } from "./modules/ScamChecker";
import { GasDashboard } from "./modules/GasDashboard";
import { DEMO_WALLET_SUMMARY } from "@/data/demo";

const MODULES = [
  { id: "approvals", label: "Approvals", Icon: ShieldAlert, Component: ApprovalRevoker, desc: "Revoke risky token approvals" },
  { id: "dust", label: "Dust", Icon: Wind, Component: DustSweeper, desc: "Sweep low-value tokens" },
  { id: "spam", label: "Spam NFTs", Icon: Image, Component: SpamNFTHider, desc: "Hide phishing / scam NFTs" },
  { id: "history", label: "History", Icon: History, Component: TxHistory, desc: "Categorized transaction log" },
  { id: "scam", label: "Scam Check", Icon: Search, Component: ScamChecker, desc: "Verify contracts before signing" },
  { id: "gas", label: "Gas & MEV", Icon: Flame, Component: GasDashboard, desc: "Gas spend + MEV protection" }
];

export function Dashboard({ demoMode }) {
  const [active, setActive] = useState("approvals");
  const { address, isConnected } = useAccount();

  const showData = demoMode || isConnected;

  const walletLabel = demoMode
    ? DEMO_WALLET_SUMMARY.ensName
    : address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : "— no wallet —";

  const ActiveComponent = MODULES.find((m) => m.id === active)?.Component;

  return (
    <section id="dashboard" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-20">
      {/* Section header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-white/30" />
            <span className="tech-label">WALLET · DIAGNOSTIC</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Diagnostics
          </h2>
        </div>
        <div className="surface px-4 py-3 flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${showData ? "bg-signal-green animate-pulse" : "bg-white/20"}`} />
          <div className="text-right sm:text-left">
            <div className="tech-label">{demoMode ? "DEMO WALLET" : isConnected ? "CONNECTED" : "NOT CONNECTED"}</div>
            <div className="font-mono text-sm">{walletLabel}</div>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="mb-6 flex gap-1 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
        {MODULES.map((m) => {
          const isActive = active === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setActive(m.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-3 border transition-all ${
                isActive
                  ? "bg-white text-ink-900 border-white"
                  : "border-white/10 text-white/60 hover:text-white hover:border-white/25"
              }`}
            >
              <m.Icon size={14} />
              <span className="tech-label" style={isActive ? { color: "#050505" } : undefined}>
                {m.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active module description */}
      <div className="mb-6 text-sm text-white/50 font-mono">
        → {MODULES.find((m) => m.id === active)?.desc}
      </div>

      {/* Active module content */}
      <div className="surface relative">
        <div className="scan-line" />
        {!showData ? (
          <EmptyState />
        ) : (
          ActiveComponent && <ActiveComponent demoMode={demoMode} />
        )}
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="py-20 px-6 text-center">
      <div className="inline-block relative mb-6">
        <div className="w-16 h-16 border border-white/20 flex items-center justify-center">
          <div className="w-8 h-8 border border-white/30 rotate-45" />
        </div>
        <div className="absolute -top-2 -right-2 w-2 h-2 bg-signal-amber animate-pulse" />
      </div>
      <div className="tech-label mb-2">STATUS · AWAITING INPUT</div>
      <h3 className="font-display text-2xl mb-3">No wallet connected</h3>
      <p className="text-white/50 max-w-md mx-auto mb-6">
        Connect an Ethereum wallet to run a real diagnostic, or toggle <span className="text-signal-amber">DEMO MODE</span> in the header to explore with sample data.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="tech-label text-white/40">USE THE CONNECT WALLET BUTTON IN THE HEADER →</div>
      </div>
    </div>
  );
}
