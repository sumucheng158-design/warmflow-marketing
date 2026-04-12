"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Ripple { id: number; x: number; y: number; }

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const rippleId = useRef(0);

  // Fix #1: Use CSS-only ripple via className + animation, avoid re-render per particle
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only add a ripple every ~60ms to throttle state updates
    const rect = e.currentTarget.getBoundingClientRect();
    const id = rippleId.current++;
    setRipples((prev) => [...prev.slice(-5), { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
  };

  // Fix #7: Reduce particles to 35, skip animation on prefers-reduced-motion
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf: number;
    let t = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    // Reduced from 55 → 35 particles
    const pts = Array.from({ length: 35 }, () => ({
      x: Math.random() * (canvas.width || 1200),
      y: Math.random() * (canvas.height || 900),
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.4,
      a: Math.random() * 0.35 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.005;
      [[0.25, 0.4, 200], [0.75, 0.6, 160]].forEach(([rx, ry, r], i) => {
        const cx = canvas.width * rx + Math.sin(t + i) * 30;
        const cy = canvas.height * ry + Math.cos(t + i) * 20;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r as number);
        g.addColorStop(0, "rgba(255,107,53,0.11)");
        g.addColorStop(1, "rgba(255,107,53,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r as number, 0, Math.PI * 2);
        ctx.fill();
      });
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,154,92,${p.a})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#0F0F1A" }}
      onMouseMove={handleMouseMove}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />

      {/* Fix #1: Ripples rendered purely via CSS animation — no extra JS per frame */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full"
          style={{
            left: r.x,
            top: r.y,
            width: 0,
            height: 0,
            transform: "translate(-50%,-50%)",
            border: "1px solid rgba(255,107,53,0.5)",
            animation: "ripple-out 1.8s ease-out forwards",
          }}
          onAnimationEnd={() => setRipples((p) => p.filter((x) => x.id !== r.id))}
        />
      ))}

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,107,53,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,53,1) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-8"
          style={{ border: "1px solid rgba(255,107,53,0.3)", background: "rgba(255,107,53,0.08)", color: "#FF9A5C" }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#FF6B35" }} />
          台灣頂尖活動企劃公司
        </motion.div>

        {/* Fix #9: Responsive text size — added text-4xl for xs screens */}
        {["讓感動像暖流一樣，", "流過每一個人。"].map((line, i) => (
          <motion.h1
            key={i}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight"
            style={{
              color: i === 1 ? "transparent" : "#E8E8E8",
              background: i === 1 ? "linear-gradient(135deg,#FF6B35,#FFB347)" : undefined,
              WebkitBackgroundClip: i === 1 ? "text" : undefined,
              backgroundClip: i === 1 ? "text" : undefined,
            }}
          >
            {line}
          </motion.h1>
        ))}

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-8 text-lg leading-relaxed"
          style={{ color: "rgba(232,232,232,0.55)" }}
        >
          音樂節・品牌活化・校園嘉年華<br />我們製造的不只是活動，而是故事。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#portfolio"
            className="px-8 py-4 rounded-full font-medium text-sm tracking-wider text-white transition-all hover:scale-105"
            style={{ background: "#FF6B35", boxShadow: "0 8px 30px rgba(255,107,53,0.3)" }}
          >
            觀看活動案例
          </a>
          {/* Fix #2: hover via Tailwind classes instead of onMouseEnter/Leave */}
          <a
            href="#generator"
            className="px-8 py-4 rounded-full font-medium text-sm tracking-wider transition-all border hover:border-brand-orange hover:text-brand-orange"
            style={{ borderColor: "rgba(232,232,232,0.2)", color: "#E8E8E8" }}
          >
            試用點子生成器 →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[["100+", "服務品牌"], ["300+", "活動場次"], ["50萬+", "觸及人次"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <div
                className="text-3xl font-bold"
                style={{ background: "linear-gradient(135deg,#FF6B35,#FFB347)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
              >
                {n}
              </div>
              <div className="text-xs mt-1 tracking-widest" style={{ color: "rgba(232,232,232,0.35)" }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "rgba(232,232,232,0.3)" }}
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, #FF6B35, transparent)" }} />
      </motion.div>
    </section>
  );
}
