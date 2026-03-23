"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400" });

// ─── Animated wave SVG ────────────────────────────────────────────────────────
function WaveLoader({ progress }: { progress: number }) {
  return (
    <div className="relative w-48 h-1.5 rounded-full overflow-hidden bg-white/10">
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, #8a6a2a, #C4A456, #e8d5a3, #C4A456, #8a6a2a)",
          backgroundSize: "200% 100%",
        }}
        animate={{
          width: `${progress}%`,
          backgroundPosition: ["0% 0%", "100% 0%"],
        }}
        transition={{
          width: { duration: 0.4, ease: "easeOut" },
          backgroundPosition: { duration: 2, repeat: Infinity, ease: "linear" },
        }}
      />
    </div>
  );
}

// ─── Floating particle ────────────────────────────────────────────────────────
function Particle({
  delay,
  x,
  size,
}: {
  delay: number;
  x: number;
  size: number;
}) {
  return (
    <motion.div
      className="absolute bottom-0 rounded-full"
      style={{
        left: `${x}%`,
        width: size,
        height: size,
        background:
          "radial-gradient(circle, rgba(196,164,86,0.6), rgba(196,164,86,0))",
      }}
      animate={{
        y: [0, -120, -240],
        opacity: [0, 0.8, 0],
        scale: [0.5, 1, 0.3],
      }}
      transition={{
        duration: 3.5 + delay,
        repeat: Infinity,
        delay,
        ease: "easeOut",
      }}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "reveal" | "done">("loading");
  const [taglineIndex, setTaglineIndex] = useState(0);

  const taglines = [
    "Where jungle meets the sea…",
    "Crafting your escape…",
    "Preparing something timeless…",
  ];

  // ── progress simulation ──────────────────────────────────────────────────
  useEffect(() => {
    const steps = [
      { target: 30, duration: 600 },
      { target: 65, duration: 800 },
      { target: 88, duration: 500 },
      { target: 100, duration: 400 },
    ];

    let current = 0;
    const runStep = (stepIndex: number) => {
      if (stepIndex >= steps.length) return;
      const { target, duration } = steps[stepIndex];
      const start = current;
      const startTime = Date.now();

      const tick = () => {
        const elapsed = Date.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(start + (target - start) * eased);
        setProgress(val);
        current = val;

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          setTimeout(() => runStep(stepIndex + 1), 80);
        }
      };
      requestAnimationFrame(tick);
    };

    setTimeout(() => runStep(0), 300);
  }, []);

  // ── tagline rotation ─────────────────────────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((i) => (i + 1) % taglines.length);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  // ── trigger reveal when progress hits 100 ───────────────────────────────
  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => setPhase("reveal"), 300);
      setTimeout(() => {
        setPhase("done");
        onComplete();
      }, 1800);
    }
  }, [progress, onComplete]);

  const particles = [
    { x: 15, delay: 0, size: 4 },
    { x: 28, delay: 0.8, size: 3 },
    { x: 42, delay: 0.3, size: 5 },
    { x: 57, delay: 1.2, size: 3 },
    { x: 71, delay: 0.6, size: 4 },
    { x: 84, delay: 1.5, size: 3 },
    { x: 93, delay: 0.9, size: 5 },
  ];

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden"
          style={{ backgroundColor: "#060606" }}
        >
          {/* Radial glow background */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(196,164,86,0.07) 0%, transparent 70%)",
            }}
          />

          {/* Horizontal gold lines */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[20, 80].map((y) => (
              <motion.div
                key={y}
                className="absolute left-0 right-0 h-px"
                style={{
                  top: `${y}%`,
                  background:
                    "linear-gradient(90deg, transparent, rgba(196,164,86,0.12), transparent)",
                }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: y / 100 }}
              />
            ))}
          </div>

          {/* Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {particles.map((p, i) => (
              <Particle key={i} {...p} />
            ))}
          </div>

          {/* ── Center content ── */}
          <AnimatePresence mode="wait">
            {phase === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, scale: 1.05 }}
                transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col items-center gap-8"
              >
                {/* Logo mark — animated waves */}
                <div className="relative flex items-center justify-center w-20 h-20">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full border border-[var(--gold)]/30"
                      style={{ width: 28 + i * 22, height: 28 + i * 22 }}
                      animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.6, 0.2, 0.6],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                  <div
                    className="w-7 h-7 rounded-full"
                    style={{
                      background: "radial-gradient(circle, #C4A456, #8a6a2a)",
                    }}
                  />
                </div>

                {/* Brand name */}
                <div className="text-center">
                  <motion.p
                    initial={{ opacity: 0, letterSpacing: "0.3em" }}
                    animate={{ opacity: 1, letterSpacing: "0.5em" }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                    className="text-xs uppercase text-[var(--gold)]/60 mb-3 tracking-[0.5em]"
                  >
                    Welcome to
                  </motion.p>
                  <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className={`text-6xl md:text-7xl text-white font-light ${greatVibes.className}`}
                    style={{ textShadow: "0 0 60px rgba(196,164,86,0.3)" }}
                  >
                    LaCascade
                  </motion.h1>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="mt-3 h-px w-32 mx-auto"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #C4A456, transparent)",
                    }}
                  />
                </div>

                {/* Tagline rotating */}
                <div className="h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={taglineIndex}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.4 }}
                      className={`text-sm text-white/30 italic text-center ${cormorant.className}`}
                    >
                      {taglines[taglineIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Progress */}
                <div className="flex flex-col items-center gap-3">
                  <WaveLoader progress={progress} />
                  <motion.span
                    className="text-xs tabular-nums"
                    style={{ color: "rgba(196,164,86,0.5)" }}
                  >
                    {progress}%
                  </motion.span>
                </div>
              </motion.div>
            )}

            {phase === "reveal" && (
              <motion.div
                key="reveal"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col items-center gap-4"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="w-12 h-12 rounded-full border-2 border-[var(--gold)] flex items-center justify-center"
                >
                  <div className="w-3 h-3 rounded-full bg-[var(--gold)]" />
                </motion.div>
                <p
                  className={`text-2xl text-[var(--gold)] ${greatVibes.className}`}
                >
                  Your journey begins…
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ delay: 1, duration: 1 }}
            className={`absolute bottom-10 text-xs text-white tracking-[0.4em] uppercase ${cormorant.className}`}
          >
            Sri Lanka · Est. 2024
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Usage wrapper (add to layout.tsx or page.tsx) ────────────────────────────
//
// "use client";
// import { useState } from "react";
// import { LoadingScreen } from "@/components/ui/LoadingScreen";
//
// export default function RootLayout({ children }) {
//   const [loaded, setLoaded] = useState(false);
//   return (
//     <>
//       {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
//       <main style={{ visibility: loaded ? "visible" : "hidden" }}>
//         {children}
//       </main>
//     </>
//   );
// }
