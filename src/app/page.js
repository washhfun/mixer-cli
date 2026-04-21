"use client";

import { useState } from "react";
import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { Footer } from "@/components/Footer";

export default function Page() {
  const [demoMode, setDemoMode] = useState(false);

  return (
    <main className="noise min-h-screen relative">
      <Background />
      <Header demoMode={demoMode} onToggleDemo={() => setDemoMode((v) => !v)} />
      <Hero demoMode={demoMode} onToggleDemo={() => setDemoMode((v) => !v)} />
      <Dashboard demoMode={demoMode} />
      <Footer />

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { scrollbar-width: none; }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}
