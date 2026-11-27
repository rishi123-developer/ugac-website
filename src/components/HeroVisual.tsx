"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Orbiting-intelligence visual: a luminous core, rotating rings and a linked node field. */
const nodes = [
  { r: 120, a: 20, s: 3.5 },
  { r: 120, a: 140, s: 2.5 },
  { r: 120, a: 255, s: 3 },
  { r: 190, a: 70, s: 4 },
  { r: 190, a: 190, s: 3 },
  { r: 190, a: 310, s: 2.5 },
  { r: 255, a: 10, s: 2.5 },
  { r: 255, a: 105, s: 3.5 },
  { r: 255, a: 215, s: 3 },
  { r: 255, a: 295, s: 4 },
];

const pt = (r: number, a: number) => {
  const rad = (a * Math.PI) / 180;
  return { x: 300 + r * Math.cos(rad), y: 300 + r * Math.sin(rad) };
};

export function HeroVisual() {
  const reduce = useReducedMotion();
  const points = nodes.map((n) => ({ ...n, ...pt(n.r, n.a) }));

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-glow-violet/20 blur-[90px]" />
      <div className="absolute inset-[30%] rounded-full bg-gold/20 blur-[70px]" />

      <svg viewBox="0 0 600 600" className="relative h-full w-full" role="presentation">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF6DC" />
            <stop offset="35%" stopColor="#D5BD7C" />
            <stop offset="100%" stopColor="#D5BD7C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D5BD7C" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#8B6CFF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4F7CFF" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <g className="svg-spin animate-slow-spin">
          <circle cx="300" cy="300" r="255" fill="none" stroke="url(#ring)" strokeWidth="1" strokeDasharray="2 10" />
          <circle cx="300" cy="300" r="190" fill="none" stroke="url(#ring)" strokeWidth="1" />
        </g>
        <g className="svg-spin animate-slow-spin-rev">
          <circle cx="300" cy="300" r="120" fill="none" stroke="url(#ring)" strokeWidth="1" strokeDasharray="1 6" />
          <ellipse cx="300" cy="300" rx="285" ry="110" fill="none" stroke="#D5BD7C" strokeOpacity="0.18" transform="rotate(-24 300 300)" />
          <ellipse cx="300" cy="300" rx="285" ry="110" fill="none" stroke="#8B6CFF" strokeOpacity="0.22" transform="rotate(32 300 300)" />
        </g>

        {/* Links between nodes */}
        <g stroke="#D5BD7C" strokeOpacity="0.16" strokeWidth="1">
          {points.map((p, i) => {
            const q = points[(i + 3) % points.length];
            return <line key={`l-${i}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} />;
          })}
          {points.slice(0, 3).map((p, i) => (
            <line key={`c-${i}`} x1={p.x} y1={p.y} x2="300" y2="300" strokeOpacity="0.28" />
          ))}
        </g>

        {/* Nodes */}
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.s}
            fill={i % 3 === 0 ? "#8B6CFF" : "#D5BD7C"}
            initial={{ opacity: 0.35 }}
            animate={reduce ? undefined : { opacity: [0.35, 1, 0.35], scale: [1, 1.5, 1] }}
            transition={{ duration: 3.5 + (i % 4), repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        ))}

        {/* Core */}
        <motion.circle
          cx="300"
          cy="300"
          r="70"
          fill="url(#core)"
          animate={reduce ? undefined : { r: [64, 76, 64] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="300" cy="300" r="9" fill="#FFF6DC" />
        <circle cx="300" cy="300" r="26" fill="none" stroke="#FFF6DC" strokeOpacity="0.4" />
      </svg>

      <div className="glass absolute -left-2 bottom-[14%] hidden animate-float rounded-2xl px-4 py-3 sm:block">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-gold">Direction</p>
        <p className="mt-1 text-sm text-white">Agentic intelligence</p>
      </div>
      <div className="glass absolute -right-2 top-[16%] hidden animate-float rounded-2xl px-4 py-3 [animation-delay:-3s] sm:block">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-gold">Focus</p>
        <p className="mt-1 text-sm text-white">Trusted automation</p>
      </div>
    </div>
  );
}
