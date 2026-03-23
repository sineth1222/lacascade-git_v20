"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Waves, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { name: "Rooms", href: "#rooms" },
  { name: "Dining", href: "#restaurant" },
  { name: "Experiences", href: "#experiences" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // page top ට ආවොත් always show
    if (latest < 10) {
      setHidden(false);
      setLastY(latest);
      return;
    }
    // 50px වඩා scroll වෙලා නම් පමණක් hide/show logic run කරනවා
    if (Math.abs(latest - lastY) < 5) return;

    if (latest > lastY) {
      // scroll down → hide
      setHidden(true);
      setMobileOpen(false);
    } else {
      // scroll up → show
      setHidden(false);
    }
    setLastY(latest);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: hidden ? "-120%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
      className="fixed top-0 z-50 w-full px-6 py-6 md:px-12"
    >
      <div className="glass mx-auto max-w-7xl rounded-2xl px-8 py-5">
        <div className="flex items-center justify-center">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <Waves className="h-8 w-8 text-[var(--gold)] transition-transform group-hover:rotate-12" />
            <span className="text-2xl font-medium tracking-tight text-white">
              LaCascade
            </span>
          </Link>

          {/* Desktop nav /}
          <div className="hidden items-center gap-10 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group relative text-sm font-medium text-gray-300 transition-colors hover:text-[var(--gold)]"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--gold)] transition-all group-hover:w-full" />
              </Link>
            ))}
            <Link
              href="#experiences"
              className="rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-medium text-black transition hover:bg-[var(--gold-dark)]"
            >
              Book Now
            </Link>
          </div>*/}

          {/* Mobile menu button /}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex md:hidden items-center justify-center rounded-full p-2 text-gray-300 hover:text-[var(--gold)] transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>*/}
        </div>

        {/* Mobile dropdown /}
        <motion.div
          initial={false}
          animate={
            mobileOpen
              ? { height: "auto", opacity: 1 }
              : { height: 0, opacity: 0 }
          }
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="overflow-hidden md:hidden"
        >
          <div className="flex flex-col gap-1 pt-4 pb-2 border-t border-white/10 mt-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-gray-300 hover:text-[var(--gold)] hover:bg-white/5 transition-all"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="#experiences"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-medium text-black text-center transition hover:bg-[var(--gold-dark)]"
            >
              Book Now
            </Link>
          </div>
        </motion.div>*/}
      </div>
    </motion.nav>
  );
}
