/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  GalleryThumbnails,
} from "lucide-react";
import { Great_Vibes, Cormorant_Garamond } from "next/font/google";

const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

// ─── Types ───────────────────────────────────────────────────────────────────

type Category = "All" | "Food" | "Party" | "Beach" | "Night";

interface GalleryImage {
  src: string;
  alt: string;
  description: string;
  category: Category;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/gal1.jpg",
    alt: "A plate full of ocean love",
    description: "Fresh, honest flavors that taste like home — but better.",
    category: "Food",
  },
  {
    src: "/images/gallery/gal2.jpg",
    alt: "Dinner under a blanket of stars",
    description: "Every candle, every laugh, every sip… feels like forever.",
    category: "Night",
  },
  {
    src: "/images/gallery/gal3.jpg",
    alt: "Barefoot and carefree with friends",
    description:
      "Kick off your shoes, call the gang — this spot is waiting for you.",
    category: "Party",
  },
  {
    src: "/images/gallery/gal7.png",
    alt: "When the night gets this beautiful",
    description: "Don't just look at the photos… come live the moment.",
    category: "Night",
  },
  {
    src: "/images/gallery/gal5.jpg",
    alt: "Breeze, books, and barefoot bliss",
    description: "No rush. No noise. Just you and the moment.",
    category: "Beach",
  },
  {
    src: "/images/gallery/gal6.jpg",
    alt: "Traditional Sri Lankan local cuisine",
    description:
      "Experience the fresh, aromatic, and bursting with island flavors.",
    category: "Food",
  },
];

const CATEGORIES: Category[] = ["All", "Food", "Party", "Beach", "Night"];
const AUTO_PLAY_INTERVAL = 5500;

// ─── Ken Burns keyframes (injected once) ─────────────────────────────────────

const KB_STYLES = `
@keyframes kenburns-1 { 0%{transform:scale(1) translate(0,0)} 100%{transform:scale(1.12) translate(-2%,-1.5%)} }
@keyframes kenburns-2 { 0%{transform:scale(1) translate(0,0)} 100%{transform:scale(1.1) translate(2%,-2%)} }
@keyframes kenburns-3 { 0%{transform:scale(1.08) translate(-1%,1%)} 100%{transform:scale(1) translate(1%,-1%)} }
@keyframes kenburns-4 { 0%{transform:scale(1) translate(1%,0)} 100%{transform:scale(1.1) translate(-1%,2%)} }
`;

// ─── Lightbox ────────────────────────────────────────────────────────────────

function Lightbox({
  image,
  onClose,
  onPrev,
  onNext,
}: {
  image: GalleryImage;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Prev */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/10 p-4 text-white hover:bg-white/20 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Image */}
        <motion.div
          key={image.src}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-[90vw] max-w-5xl h-[80vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="90vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <p
              className={`text-3xl text-[var(--gold)] mb-2 ${greatVibes.className}`}
            >
              {image.alt}
            </p>
            <p
              className={`text-white/80 text-base font-light ${cormorant.className}`}
            >
              {image.description}
            </p>
          </div>
        </motion.div>

        {/* Next */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/10 p-4 text-white hover:bg-white/20 transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function GalleryCarousel() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [kbVariant, setKbVariant] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  const filtered = galleryImages.filter(
    (img) => activeCategory === "All" || img.category === activeCategory,
  );

  const safeIndex = Math.min(currentIndex, filtered.length - 1);
  const current = filtered[safeIndex];

  // ── navigation ──────────────────────────────────────────────────────────────
  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setKbVariant((v) => (v % 4) + 1);
      setCurrentIndex((i) => {
        const next = i + dir;
        if (next < 0) return filtered.length - 1;
        if (next >= filtered.length) return 0;
        return next;
      });
      setProgress(0);
    },
    [filtered.length],
  );

  // ── auto-play ───────────────────────────────────────────────────────────────
  useEffect(() => {
    if (isPaused || lightboxOpen) return;
    intervalRef.current = setInterval(() => go(1), AUTO_PLAY_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [go, isPaused, lightboxOpen]);

  // ── progress bar ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (isPaused || lightboxOpen) return;
    setProgress(0);
    const step = 100 / (AUTO_PLAY_INTERVAL / 50);
    progressRef.current = setInterval(() => {
      setProgress((p) => Math.min(p + step, 100));
    }, 50);
    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [safeIndex, isPaused, lightboxOpen]);

  // ── reset index on category change ─────────────────────────────────────────
  useEffect(() => {
    setCurrentIndex(0);
    setProgress(0);
  }, [activeCategory]);

  // ── keyboard ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (lightboxOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go, lightboxOpen]);

  const kbAnimation = `kenburns-${kbVariant} ${AUTO_PLAY_INTERVAL}ms ease-in-out forwards`;

  return (
    <>
      {/* inject KB keyframes once */}
      <style>{KB_STYLES}</style>

      <section
        id="gallery"
        className="relative py-24 md:py-32 overflow-hidden bg-[#080808]"
      >
        {/* subtle grain overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* ── Header ── */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 rounded-full border border-[var(--gold)]/30 bg-black/40 px-6 py-2 text-[var(--gold)] mb-8">
              <GalleryThumbnails size={18} />
              <span className="text-xs font-medium uppercase tracking-widest">
                LaCascade Moments
              </span>
            </div>
            <h2
              className={`text-5xl md:text-7xl font-light text-white tracking-tight ${cormorant.className}`}
            >
              Captured{" "}
              <span
                className={`italic text-[var(--gold)] ${cormorant.className}`}
              >
                Elegance
              </span>
            </h2>
            <p
              className={`mt-4 text-lg text-white/40 font-light ${cormorant.className}`}
            >
              Timeless moments of luxury, nature, and tranquility.
            </p>
          </div>

          {/* ── Category Filter ── */}
          <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-5 py-2 text-xs font-medium uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat
                    ? "text-black"
                    : "text-white/50 hover:text-white border border-white/10 hover:border-white/30"
                }`}
              >
                {activeCategory === cat && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 rounded-full bg-[var(--gold)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>

          {/* ── Cinematic Stage ── */}
          {filtered.length > 0 && current ? (
            <div
              className="relative mx-auto"
              style={{ maxWidth: "1100px" }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Progress bar */}
              <div className="absolute top-0 left-0 right-0 z-30 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[var(--gold)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>

              {/* Counter */}
              <div className="absolute top-5 right-5 z-30 flex items-center gap-2">
                <span
                  className={`text-sm text-white/40 ${cormorant.className}`}
                >
                  <span className="text-[var(--gold)] text-base">
                    {safeIndex + 1}
                  </span>
                  {" / "}
                  {filtered.length}
                </span>
              </div>

              {/* Main image area */}
              <div className="relative h-[60vh] sm:h-[72vh] md:h-[82vh] rounded-2xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/[0.06]">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={`${activeCategory}-${safeIndex}`}
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
                    transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
                    className="absolute inset-0"
                  >
                    {/* Ken Burns image */}
                    <div
                      className="absolute inset-0 will-change-transform"
                      style={{ animation: kbAnimation }}
                    >
                      <Image
                        src={current.src}
                        alt={current.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 1100px"
                        priority
                      />
                    </div>

                    {/* Gradient layers */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/20" />

                    {/* Category tag */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="absolute top-6 left-6 z-20"
                    >
                      <span className="rounded-full border border-[var(--gold)]/40 bg-black/40 backdrop-blur-sm px-4 py-1.5 text-[10px] uppercase tracking-widest text-[var(--gold)]">
                        {current.category}
                      </span>
                    </motion.div>

                    {/* Hover caption overlay */}
                    <div
                      className="group absolute inset-0 z-10 cursor-pointer"
                      onClick={() => setLightboxOpen(true)}
                    >
                      {/* Zoom hint on hover */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="rounded-full bg-black/50 backdrop-blur-sm border border-white/20 p-4">
                          <ZoomIn size={24} className="text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Text overlay */}
                    <div className="absolute bottom-0 left-0 right-0 z-20 p-8 md:p-12">
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.7 }}
                        className={`text-4xl md:text-6xl text-[var(--gold)] mb-3 drop-shadow-[0_4px_16px_rgba(196,164,86,0.5)] ${greatVibes.className}`}
                      >
                        {current.alt}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45, duration: 0.6 }}
                        className="flex items-end gap-6"
                      >
                        <div className="w-8 h-[1px] bg-[var(--gold)]/60 mb-1 flex-shrink-0" />
                        <p
                          className={`text-base md:text-lg text-white/70 font-light italic ${cormorant.className}`}
                        >
                          {current.description}
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Nav arrows */}
                <button
                  onClick={() => go(-1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-30 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 p-3 text-white hover:border-[var(--gold)]/50 hover:text-[var(--gold)] transition-all duration-300"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={() => go(1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-30 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 p-3 text-white hover:border-[var(--gold)]/50 hover:text-[var(--gold)] transition-all duration-300"
                >
                  <ChevronRight size={22} />
                </button>
              </div>

              {/* ── Thumbnail strip ── */}
              <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {filtered.map((img, i) => (
                  <button
                    key={img.src}
                    onClick={() => {
                      setDirection(i > safeIndex ? 1 : -1);
                      setCurrentIndex(i);
                      setProgress(0);
                    }}
                    className={`relative flex-shrink-0 rounded-lg overflow-hidden transition-all duration-300 ${
                      i === safeIndex
                        ? "ring-2 ring-[var(--gold)] opacity-100 scale-105"
                        : "opacity-40 hover:opacity-70"
                    }`}
                    style={{ width: 72, height: 48 }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="72px"
                    />
                  </button>
                ))}
              </div>

              {/* ── Dot indicators ── */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {filtered.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > safeIndex ? 1 : -1);
                      setCurrentIndex(i);
                      setProgress(0);
                    }}
                    className={`rounded-full transition-all duration-300 ${
                      i === safeIndex
                        ? "w-6 h-1.5 bg-[var(--gold)]"
                        : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-white/30">
              <p className={`text-2xl ${cormorant.className}`}>
                No images in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightboxOpen && current && (
        <Lightbox
          image={current}
          onClose={() => setLightboxOpen(false)}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
        />
      )}
    </>
  );
}
