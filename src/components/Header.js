"use client";

import { useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Logo } from "./Logo";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "X", href: "https://x.com/washhfun", external: true },
  { label: "GitHub", href: "https://github.com/washhfun", external: true },
  { label: "Buy Coin", href: "https://gmgn.ai", external: true, highlight: true }
];

export function Header({ demoMode, onToggleDemo }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 border-b border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <Logo size={36} className="text-white transition-transform group-hover:rotate-45 duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none">WASHH</span>
            <span className="tech-label mt-1">ETH · CLEANER</span>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onToggleDemo}
            className={`tech-label px-3 py-2 border transition-all ${
              demoMode
                ? "border-signal-amber/40 text-signal-amber bg-signal-amber/5"
                : "border-white/15 text-white/60 hover:text-white hover:border-white/30"
            }`}
          >
            {demoMode ? "◉ DEMO MODE" : "○ LIVE MODE"}
          </button>

          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={`tech-label px-3 py-2 border transition-all ${
                link.highlight
                  ? "border-signal-green/40 text-signal-green hover:bg-signal-green/10"
                  : "border-white/15 text-white/60 hover:text-white hover:border-white/30"
              }`}
            >
              {link.label}
            </a>
          ))}

          <div className="ml-2">
            <ConnectButton
              accountStatus={{ smallScreen: "avatar", largeScreen: "full" }}
              chainStatus={{ smallScreen: "icon", largeScreen: "icon" }}
              showBalance={{ smallScreen: false, largeScreen: false }}
            />
          </div>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2">
          <ConnectButton
            accountStatus="avatar"
            chainStatus="icon"
            showBalance={false}
            label="Connect"
          />
          <button
            onClick={() => setOpen(!open)}
            className="w-10 h-10 border border-white/15 flex items-center justify-center"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/8 bg-ink-900/95 backdrop-blur">
          <div className="px-4 py-4 space-y-2">
            <button
              onClick={() => {
                onToggleDemo();
                setOpen(false);
              }}
              className={`w-full tech-label px-3 py-3 border transition-all text-left ${
                demoMode
                  ? "border-signal-amber/40 text-signal-amber"
                  : "border-white/15 text-white/60"
              }`}
            >
              {demoMode ? "◉ DEMO MODE (TAP TO DISABLE)" : "○ LIVE MODE (TAP FOR DEMO)"}
            </button>
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`block tech-label px-3 py-3 border transition-all ${
                  link.highlight
                    ? "border-signal-green/40 text-signal-green"
                    : "border-white/15 text-white/60"
                }`}
              >
                {link.label} →
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
