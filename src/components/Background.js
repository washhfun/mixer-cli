"use client";

import { useEffect, useRef } from "react";

export function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);

    // Generate particle field — floating dots
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      size: Math.random() * 1.5 + 0.3,
      opacity: Math.random() * 0.4 + 0.1
    }));

    let t = 0;
    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Radial gradient following cursor
      const gx = mouseX * w;
      const gy = mouseY * h;
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 600);
      grad.addColorStop(0, "rgba(255,255,255,0.025)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Particles
      ctx.fillStyle = "#FAFAFA";
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect nearby particles
      ctx.strokeStyle = "#FAFAFA";
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) {
            ctx.globalAlpha = (1 - d / 140) * 0.08;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      t += 0.005;
      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-0 bp-grid opacity-[0.4] pointer-events-none -z-10" />
      <div className="fixed inset-0 bp-grid-fine opacity-[0.3] pointer-events-none -z-10" />
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none -z-10" />

      {/* Corner brackets */}
      <div className="fixed top-4 left-4 w-6 h-6 border-l border-t border-white/20 pointer-events-none z-0" />
      <div className="fixed top-4 right-4 w-6 h-6 border-r border-t border-white/20 pointer-events-none z-0" />
      <div className="fixed bottom-4 left-4 w-6 h-6 border-l border-b border-white/20 pointer-events-none z-0" />
      <div className="fixed bottom-4 right-4 w-6 h-6 border-r border-b border-white/20 pointer-events-none z-0" />
    </>
  );
}
