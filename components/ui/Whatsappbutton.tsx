"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
});

const WHATSAPP_NUMBER = "94705089955"; // ← ඔයාගේ number (country code + number, no +)
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello LaCascade! I'd like to know more about your experiences and availability. 🌿",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

// ─── Pulse ring ──────────────────────────────────────────────────────────────
function PulseRing({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      className="absolute inset-0 rounded-full bg-[#25D366]/30"
      animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
      transition={{ duration: 2, repeat: Infinity, delay, ease: "easeOut" }}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hasShownTooltip, setHasShownTooltip] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Show button after 2s, auto-show tooltip once after 4s
  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 2000);
    const t2 = setTimeout(() => {
      if (!hasShownTooltip) {
        setShowTooltip(true);
        setHasShownTooltip(true);
        setTimeout(() => setShowTooltip(false), 4000);
      }
    }, 4500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="fixed bottom-10 left-10 z-[60] flex flex-col items-start gap-3"
        >
          {/* ── Chat popup card ── */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.94 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative w-72 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                style={{ background: "#0f0f0f" }}
              >
                {/* Header */}
                <div
                  className="flex items-center gap-3 px-4 py-3"
                  style={{
                    background: "linear-gradient(135deg, #075E54, #128C7E)",
                  }}
                >
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold text-sm">
                      LC
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#075E54]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm leading-none mb-0.5">
                      LaCascade Resort
                    </p>
                    <p className="text-green-200/70 text-xs">
                      🟢 Typically replies instantly
                    </p>
                  </div>
                  {/* Close */}
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full p-1 hover:bg-white/10 transition-colors"
                  >
                    <X size={16} className="text-white/70" />
                  </button>
                </div>

                {/* Chat bubble area */}
                <div className="px-4 py-4 space-y-3">
                  {/* Incoming message bubble */}
                  <div className="flex items-end gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#128C7E]/30 flex-shrink-0 flex items-center justify-center text-[10px] text-[#25D366] font-bold">
                      LC
                    </div>
                    <div
                      className="rounded-2xl rounded-bl-sm px-4 py-3 max-w-[85%] shadow-sm"
                      style={{
                        background: "#1e1e1e",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <p
                        className={`text-white/90 text-sm leading-relaxed ${cormorant.className}`}
                      >
                        Welcome to LaCascade 🌿
                        <br />
                        <span className="text-white/60 text-xs">
                          Ask us about experiences, room availability, or
                          anything else!
                        </span>
                      </p>
                      <p className="text-white/20 text-[10px] mt-1.5 text-right">
                        {new Date().toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA button */}
                <div className="px-4 pb-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-xl py-3 text-sm font-semibold text-white transition-all hover:brightness-110 active:scale-95"
                    style={{
                      background: "linear-gradient(135deg, #25D366, #128C7E)",
                    }}
                  >
                    {/* WhatsApp icon */}
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Start Chat on WhatsApp
                  </a>
                </div>

                {/* Bottom note */}
                <p
                  className={`text-center text-[10px] text-white/20 pb-3 ${cormorant.className}`}
                >
                  🔒 Your conversation is private
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Auto tooltip (one-time) ── */}
          <AnimatePresence>
            {showTooltip && !open && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="rounded-xl bg-[#0f0f0f] border border-white/10 px-4 py-2.5 shadow-xl pointer-events-none"
              >
                <p className={`text-sm text-white/80 ${cormorant.className}`}>
                  💬 Chat with us on WhatsApp!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── FAB button ── */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setOpen((p) => !p);
              setShowTooltip(false);
            }}
            className="relative w-14 h-14 rounded-full shadow-2xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
            aria-label="Chat on WhatsApp"
          >
            {/* Pulse rings (only when closed) */}
            {!open && (
              <>
                <PulseRing delay={0} />
                <PulseRing delay={0.8} />
              </>
            )}

            {/* Icon swap */}
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} className="text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="wa"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
