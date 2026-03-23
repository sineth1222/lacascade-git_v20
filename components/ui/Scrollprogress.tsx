"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  // Arc radius & circumference
  const R = 18;
  const CIRC = 2 * Math.PI * R;

  // strokeDashoffset: full (hidden) → 0 (complete)
  const strokeDashoffset = useTransform(scrollYProgress, [0, 1], [CIRC, 0]);

  // scaleX for top bar
  const scaleX = scrollYProgress;

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setVisible(v > 0.015);
      setPercent(Math.round(v * 100));
    });
    return unsub;
  }, [scrollYProgress]);

  return (
    <>
      {/* ── Top shimmer progress bar ── */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left"
        style={{
          scaleX,
          background:
            "linear-gradient(90deg, #6b4f1a, #C4A456, #f0e0a0, #C4A456, #6b4f1a)",
        }}
      />

      {/* Glow under bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[59] h-5 origin-left pointer-events-none"
        style={{
          scaleX,
          background:
            "linear-gradient(180deg, rgba(196,164,86,0.2) 0%, transparent 100%)",
        }}
      />

      {/* ── Circular indicator + Top button (bottom right) ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.8 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="fixed bottom-50 right-8 z-[60] flex flex-col items-center gap-2"
      >
        {/* SVG ring */}
        <div className="relative w-11 h-11">
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            className="-rotate-90 absolute inset-0"
          >
            <defs>
              <linearGradient id="goldArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8a6a2a" />
                <stop offset="50%" stopColor="#C4A456" />
                <stop offset="100%" stopColor="#f0e0a0" />
              </linearGradient>
            </defs>
            {/* Track ring */}
            <circle
              cx="22"
              cy="22"
              r={R}
              fill="rgba(0,0,0,0.55)"
              stroke="rgba(196,164,86,0.12)"
              strokeWidth="2"
            />
            {/* Animated arc */}
            <motion.circle
              cx="22"
              cy="22"
              r={R}
              fill="none"
              stroke="url(#goldArc)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              style={{ strokeDashoffset }}
            />
          </svg>

          {/* Percent in center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-[9px] font-semibold tabular-nums leading-none"
              style={{ color: "rgba(196,164,86,0.85)" }}
            >
              {percent}
            </span>
          </div>
        </div>

        {/* Back to top */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full border border-[var(--gold)]/20 bg-black/60 backdrop-blur-sm px-2.5 py-1 text-[8px] uppercase tracking-widest hover:border-[var(--gold)]/50 transition-colors"
          style={{ color: "rgba(196,164,86,0.55)" }}
        >
          Top ↑
        </motion.button>
      </motion.div>
    </>
  );
}
