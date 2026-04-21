"use client";

import { Logo } from "./Logo";

const FOOTER_LINKS = [
  { label: "x.com/washhfun", href: "https://x.com/washhfun" },
  { label: "github.com/washhfun", href: "https://github.com/washhfun" },
  { label: "gmgn.ai", href: "https://gmgn.ai" }
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo size={28} className="text-white" />
              <span className="font-display font-bold text-lg">WASHH</span>
            </div>
            <p className="text-sm text-white/50 max-w-xs">
              An all-in-one Ethereum wallet hygiene toolkit. Built for people who actually read the approval prompt.
            </p>
          </div>

          <div>
            <div className="tech-label text-white/40 mb-3">LINKS</div>
            <div className="space-y-2">
              {FOOTER_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-white/70 hover:text-white font-mono"
                >
                  → {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="tech-label text-white/40 mb-3">DISCLAIMER</div>
            <p className="text-xs text-white/50 leading-relaxed">
              Washh is an open-source tool. It does not custody your assets or private keys. All actions are signed
              locally through your connected wallet. Verify every transaction before you sign. Nothing here is
              financial advice.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="tech-label text-white/40">© 2026 · WASHH · MIT LICENSE</div>
          <div className="tech-label text-white/40">v1.0.0 · ETHEREUM + L2</div>
        </div>
      </div>
    </footer>
  );
}
