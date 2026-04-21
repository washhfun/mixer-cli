"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { DEMO_APPROVALS } from "@/data/demo";

const RISK_META = {
  critical: { label: "CRITICAL", color: "#FF4D4D", bg: "rgba(255,77,77,0.1)", border: "rgba(255,77,77,0.4)" },
  high: { label: "HIGH", color: "#FF4D4D", bg: "rgba(255,77,77,0.06)", border: "rgba(255,77,77,0.3)" },
  medium: { label: "MEDIUM", color: "#FFB454", bg: "rgba(255,180,84,0.08)", border: "rgba(255,180,84,0.3)" },
  low: { label: "LOW", color: "#4ADE80", bg: "rgba(74,222,128,0.06)", border: "rgba(74,222,128,0.25)" }
};

export function ApprovalRevoker({ demoMode }) {
  const [approvals, setApprovals] = useState(demoMode ? DEMO_APPROVALS : []);
  const [revoking, setRevoking] = useState(null);
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return approvals;
    return approvals.filter((a) => a.risk === filter);
  }, [approvals, filter]);

  const counts = useMemo(() => {
    const c = { critical: 0, high: 0, medium: 0, low: 0 };
    approvals.forEach((a) => (c[a.risk] = (c[a.risk] || 0) + 1));
    return c;
  }, [approvals]);

  const handleRevoke = (id) => {
    setRevoking(id);
    // Simulate revoke transaction
    setTimeout(() => {
      setApprovals((prev) => prev.filter((a) => a.id !== id));
      setRevoking(null);
    }, 1400);
  };

  return (
    <div>
      {/* Summary row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-white/8">
        <StatCell label="CRITICAL" value={counts.critical} color="#FF4D4D" />
        <StatCell label="HIGH" value={counts.high} color="#FF4D4D" />
        <StatCell label="MEDIUM" value={counts.medium} color="#FFB454" />
        <StatCell label="LOW" value={counts.low} color="#4ADE80" />
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 p-4 border-b border-white/8 overflow-x-auto no-scrollbar">
        <span className="tech-label text-white/40 flex-shrink-0">FILTER:</span>
        {["all", "critical", "high", "medium", "low"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`tech-label px-3 py-1.5 border transition-all flex-shrink-0 ${
              filter === f
                ? "bg-white text-ink-900 border-white"
                : "border-white/15 text-white/60 hover:border-white/30"
            }`}
            style={filter === f ? { color: "#050505" } : undefined}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="divide-y divide-white/5">
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <CheckCircle2 className="mx-auto mb-3 text-signal-green" size={32} />
            <div className="font-display text-xl mb-1">All clean</div>
            <div className="text-sm text-white/50">No approvals matching this filter.</div>
          </div>
        )}

        {filtered.map((a) => {
          const meta = RISK_META[a.risk];
          const isRevoking = revoking === a.id;
          return (
            <div key={a.id} className="p-4 sm:p-5 hover:bg-white/[0.02] transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Token */}
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="w-10 h-10 flex items-center justify-center border text-xs font-mono flex-shrink-0"
                    style={{ borderColor: meta.border, color: meta.color, background: meta.bg }}
                  >
                    <ShieldAlert size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display font-semibold">{a.token}</span>
                      <span
                        className="tech-label px-2 py-0.5"
                        style={{ color: meta.color, background: meta.bg, border: `1px solid ${meta.border}` }}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <div className="text-xs text-white/50 font-mono mt-1 truncate">
                      → {a.spender} · {a.spenderAddress}
                    </div>
                    <div className="text-xs text-white/40 mt-1">{a.reason}</div>
                  </div>
                </div>

                {/* Right details */}
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="hidden sm:block text-right">
                    <div className="tech-label text-white/40">ALLOWANCE</div>
                    <div className="font-mono text-sm">{a.amount}</div>
                  </div>
                  <div className="hidden md:block text-right">
                    <div className="tech-label text-white/40 flex items-center gap-1 justify-end">
                      <Clock size={10} /> LAST USED
                    </div>
                    <div className="font-mono text-sm">{a.lastUsed}</div>
                  </div>
                  <button
                    onClick={() => handleRevoke(a.id)}
                    disabled={isRevoking}
                    className="btn-danger flex-shrink-0 disabled:opacity-50"
                  >
                    {isRevoking ? "Revoking..." : "Revoke"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer actions */}
      {filtered.length > 1 && (
        <div className="p-4 border-t border-white/8 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-white/50">
            <AlertTriangle size={14} className="text-signal-amber" />
            <span>Each revocation is a separate transaction and costs gas.</span>
          </div>
          <button
            onClick={() => {
              const highRisk = filtered.filter((a) => ["critical", "high"].includes(a.risk));
              highRisk.forEach((a, i) => setTimeout(() => handleRevoke(a.id), i * 200));
            }}
            className="btn-ghost"
          >
            Revoke all high-risk
          </button>
        </div>
      )}
    </div>
  );
}

function StatCell({ label, value, color }) {
  return (
    <div className="p-4 border-r border-white/8 last:border-r-0">
      <div className="tech-label text-white/40">{label}</div>
      <div className="font-display text-2xl font-bold mt-1" style={{ color }}>
        {value}
      </div>
    </div>
  );
}
