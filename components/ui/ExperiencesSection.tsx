/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @next/next/no-img-element */
"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Kayak,
  Moon,
  Palmtree,
  Sparkle,
  X,
  Calendar,
  User,
  Mail,
  Phone,
  ChevronRight,
  CheckCircle,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { Cormorant_Garamond } from "next/font/google";
import { useState } from "react";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

// ─── Types ───────────────────────────────────────────────────────────────────

interface Experience {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  icon: React.ReactNode;
  duration: string;
  groupSize: string;
  price: string;
  highlights: string[];
  color: string;
}

interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  timeHour: string; // ← add
  timeMinute: string; // ← add
  timePeriod: string;
  guests: string;
  notes: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const experiences: Experience[] = [
  {
    title: "Kayak Rides",
    description:
      "Glide through calm lagoons and mangroves at sunrise or sunset — pure tranquility.",
    longDescription:
      "Paddle through pristine lagoons and ancient mangrove forests as golden light dances on the water. Our guided kayak tours take you through hidden waterways teeming with exotic birdlife, offering an intimate connection with Sri Lanka's coastal wilderness. Perfect for beginners and seasoned paddlers alike.",
    image: "/images/kayak2.jpg",
    icon: <Kayak size={28} />,
    duration: "2–3 hours",
    groupSize: "2–8 guests",
    price: "From $45/person",
    highlights: [
      "Sunrise & sunset sessions",
      "Mangrove ecosystem tour",
      "Guided by local experts",
      "All equipment provided",
    ],
    color: "#4A9EBF",
  },
  {
    title: "Turtle Watching",
    description:
      "Witness endangered sea turtles nesting on Rekawa Beach under the stars.",
    longDescription:
      "Join our conservation team on Rekawa Beach for an unforgettable night under the stars as ancient sea turtles return to shore. This rare encounter is guided by wildlife experts dedicated to turtle conservation, ensuring a respectful, ethical experience you'll carry with you forever.",
    image: "/images/turtul.jpg",
    icon: <Moon size={28} />,
    duration: "3–4 hours",
    groupSize: "4–12 guests",
    price: "From $55/person",
    highlights: [
      "Nesting season: Apr–Sep",
      "Conservation-certified guides",
      "Night beach walk included",
      "Contribution to protection fund",
    ],
    color: "#7B6EA6",
  },
  {
    title: "Jungle & Beach Nightlife",
    description:
      "From quiet beach bonfires to intimate local bars — evenings made unforgettable.",
    longDescription:
      "As the sun dips below the Indian Ocean, let us curate your perfect evening. Choose from a crackling beach bonfire with freshly caught seafood, a barefoot cocktail hour at our garden terrace, or an authentic immersion into the local village nightlife. Every evening is a story waiting to be told.",
    image: "/images/night.jpg",
    icon: <Palmtree size={28} />,
    duration: "4–6 hours",
    groupSize: "2–20 guests",
    price: "From $35/person",
    highlights: [
      "Customizable evening itinerary",
      "Fresh seafood BBQ option",
      "Local cultural immersion",
      "Private bonfire setup",
    ],
    color: "#C4873A",
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const overlayVariant = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const panelVariant = {
  hidden: { x: "100%", opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.32, 0.72, 0, 1] as const },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] as const },
  },
};

const formVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, delay: 0.1 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.25 } },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function ExperienceCard({
  experience,
  onClick,
}: {
  experience: Experience;
  onClick: () => void;
}) {
  return (
    <motion.div
      variants={cardVariant}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Icon badge */}
        <div
          className="absolute top-4 left-4 rounded-xl p-3 text-white"
          style={{
            backgroundColor: experience.color + "33",
            border: `1px solid ${experience.color}55`,
          }}
        >
          <span style={{ color: experience.color }}>{experience.icon}</span>
        </div>

        {/* Price */}
        <div className="absolute top-4 right-4 rounded-full bg-black/60 backdrop-blur-sm px-3 py-1 text-xs gold-text border border-white/10">
          {experience.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2">
          {experience.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
          {experience.description}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/10 pt-4">
          <span>⏱ {experience.duration}</span>
          <span>👥 {experience.groupSize}</span>
        </div>

        {/* Hover CTA */}
        <div
          className="mt-4 flex items-center gap-2 text-sm font-medium transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0"
          style={{ color: experience.color }}
        >
          View Details <ChevronRight size={16} />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Booking Form ─────────────────────────────────────────────────────────────

function BookingForm({
  experience,
  onClose,
  onBack,
}: {
  experience: Experience;
  onClose: () => void;
  onBack: () => void;
}) {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    notes: "",
    timeHour: "09",
    timeMinute: "00",
    timePeriod: "AM",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // ── EmailJS integration ──────────────────────────────────────────────────
    // Replace these with your actual EmailJS credentials:
    //   SERVICE_ID  → your EmailJS service ID
    //   TEMPLATE_ID → your EmailJS template ID
    //   PUBLIC_KEY  → your EmailJS public key
    //
    // Template variables available: {{experience}}, {{name}}, {{email}},
    // {{phone}}, {{checkIn}}, {{checkOut}}, {{guests}}, {{notes}}
    // ────────────────────────────────────────────────────────────────────────

    try {
      const { default: emailjs } = await import("@emailjs/browser");

      const templateData = {
        experience: experience.title,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: formData.guests,
        notes: formData.notes || "None",
        time: `${formData.timeHour}:${formData.timeMinute} ${formData.timePeriod}`,
      };

      // 1️⃣ Admin ට booking notification
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        templateData,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      // 2️⃣ User ට thank you email
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_THANKYOU_TEMPLATE_ID!,
        templateData,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      /*await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          experience: experience.title,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          guests: formData.guests,
          notes: formData.notes || "None",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );*/

      setStatus("success");
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        variants={formVariant}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center justify-center h-full text-center px-8 py-16"
      >
        <div
          className="rounded-full p-4 mb-6"
          style={{ backgroundColor: experience.color + "22" }}
        >
          <CheckCircle size={48} style={{ color: experience.color }} />
        </div>
        <h3 className="text-2xl font-semibold text-white mb-3">
          Booking Confirmed!
        </h3>
        <p className="text-gray-400 mb-2">
          Thank you, <strong className="text-white">{formData.name}</strong>!
        </p>
        <p className="text-gray-400 text-sm mb-8">
          A confirmation has been sent to{" "}
          <strong className="text-white">{formData.email}</strong>. Our team
          will be in touch within 24 hours.
        </p>
        <button
          onClick={onClose}
          className="rounded-full px-8 py-3 text-sm font-medium text-white transition-all"
          style={{ backgroundColor: experience.color }}
        >
          Close
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      variants={formVariant}
      initial="hidden"
      animate="visible"
      exit="exit"
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 pb-8"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-2"
      >
        <ArrowLeft size={16} /> Back to details
      </button>

      <h3 className="text-xl font-semibold text-white">
        Book <span style={{ color: experience.color }}>{experience.title}</span>
      </h3>
      <p className="text-sm text-gray-400 -mt-2">
        Fill in your details and we'll confirm soon.
      </p>

      {/* Name */}
      <div className="relative">
        <User
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          required
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 transition-colors"
        />
      </div>

      {/* Email */}
      <div className="relative">
        <Mail
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          required
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 transition-colors"
        />
      </div>

      {/* Phone */}
      <div className="relative">
        <Phone
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          required
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 transition-colors"
        />
      </div>

      {/* Dates /}
      <div className="grid grid-cols-2 gap-3">
        <div className="relative">
          <Calendar
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            required
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-white/30 transition-colors [color-scheme:dark]"
          />
          <span className="block text-xs text-gray-500 mt-1 ml-1">
            Booking Date
          </span>
        </div>
        <div className="relative">
          <Calendar
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            //required
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-white/30 transition-colors [color-scheme:dark]"
          />
          <span className="block text-xs text-gray-500 mt-1 ml-1">
            Time
          </span>
        </div>
      </div>*/}

      {/* Dates + Time */}
      <div className="grid grid-cols-2 gap-3">
        {/* Booking Date */}
        <div className="relative">
          <Calendar
            size={16}
            className="absolute left-3.5 top-[14px] text-gray-500 pointer-events-none"
          />
          <input
            required
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-white/30 transition-colors [color-scheme:dark]"
          />
          <span className="block text-xs text-gray-500 mt-1 ml-1">
            Booking Date
          </span>
        </div>

        {/* Time Picker */}
        <div className="relative">
          {/* Clock icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute left-3.5 top-[14px] text-gray-500 pointer-events-none"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>

          <div className="flex rounded-xl bg-white/5 border border-white/10 overflow-hidden focus-within:border-white/30 transition-colors">
            {/* Hour */}
            <select
              name="timeHour"
              value={formData.timeHour}
              onChange={handleChange}
              className="flex-1 bg-transparent pl-10 pr-1 py-3 text-sm text-gray-300 focus:outline-none appearance-none [color-scheme:dark] cursor-pointer"
            >
              {Array.from({ length: 12 }, (_, i) => {
                const h = String(i + 1).padStart(2, "0");
                return (
                  <option key={h} value={h}>
                    {h}
                  </option>
                );
              })}
            </select>

            <span className="flex items-center text-gray-500 text-sm select-none">
              :
            </span>

            {/* Minute */}
            <select
              name="timeMinute"
              value={formData.timeMinute}
              onChange={handleChange}
              className="flex-1 bg-transparent px-1 py-3 text-sm text-gray-300 focus:outline-none appearance-none [color-scheme:dark] cursor-pointer"
            >
              {["00", "15", "30", "45"].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            {/* AM / PM */}
            <div className="flex items-center pr-2 pl-1 gap-1">
              {["AM", "PM"].map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() =>
                    handleChange({
                      target: { name: "timePeriod", value: period },
                    } as React.ChangeEvent<HTMLSelectElement>)
                  }
                  className={`rounded-lg px-2 py-1 text-xs font-medium transition-all ${
                    formData.timePeriod === period
                      ? "bg-[var(--gold)] text-black"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          <span className="block text-xs text-gray-500 mt-1 ml-1">Time</span>
        </div>
      </div>
      {/* Guests */}
      <div>
        <select
          name="guests"
          value={formData.guests}
          onChange={handleChange}
          className="w-full rounded-xl bg-gray-700 border border-white/10 px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-white/30 transition-colors [color-scheme:dark]"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>
              {n} Guest{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      {/* Special requests */}
      <textarea
        name="notes"
        placeholder="Special requests or notes (optional)"
        value={formData.notes}
        onChange={handleChange}
        rows={3}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
      />

      {status === "error" && (
        <p className="text-red-400 text-xs">
          Something went wrong. Please try again or contact us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition-all disabled:opacity-60 mt-2"
        style={{ backgroundColor: experience.color }}
      >
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          "Book Now"
        )}
      </button>
    </motion.form>
  );
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({
  experience,
  onClose,
}: {
  experience: Experience;
  onClose: () => void;
}) {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        variants={overlayVariant}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
      />

      {/* Sliding panel */}
      <motion.div
        variants={panelVariant}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md overflow-y-auto bg-[#0D0D0D] border-l border-white/10 shadow-2xl"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rounded-full p-2 bg-white/5 hover:bg-white/15 transition-colors z-10"
        >
          <X size={18} className="text-white" />
        </button>

        {/* Hero image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={experience.image}
            alt={experience.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
          <div
            className="absolute bottom-4 left-6 rounded-xl p-3"
            style={{
              backgroundColor: experience.color + "33",
              border: `1px solid ${experience.color}55`,
            }}
          >
            <span style={{ color: experience.color }}>{experience.icon}</span>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 pt-4">
          <AnimatePresence mode="wait">
            {!showForm ? (
              <motion.div
                key="details"
                variants={formVariant}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <h2 className="text-2xl font-semibold text-white mb-1">
                  {experience.title}
                </h2>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  {experience.longDescription}
                </p>

                {/* Meta */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "Duration", value: experience.duration },
                    { label: "Group", value: experience.groupSize },
                    { label: "Pricing", value: experience.price },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-white/5 border border-white/10 p-3 text-center"
                    >
                      <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                        {item.label}
                      </p>
                      <p className="text-xs font-medium text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div className="mb-8">
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                    What's Included
                  </p>
                  <ul className="space-y-2">
                    {experience.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-3 text-sm text-gray-300"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: experience.color }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Book Now */}
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full rounded-full py-4 text-sm font-semibold text-white transition-all hover:brightness-110 active:scale-95"
                  style={{ backgroundColor: experience.color }}
                >
                  Book Now
                </button>
              </motion.div>
            ) : (
              <BookingForm
                key="form"
                experience={experience}
                onClose={onClose}
                onBack={() => setShowForm(false)}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export function ExperiencesSection() {
  const [selected, setSelected] = useState<Experience | null>(null);

  return (
    <>
      <section id="experiences" className="py-32">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-[var(--gold)]/30 bg-black/40 px-6 py-2 text-[var(--gold)] mb-8">
              <Sparkle size={20} />
              <span className="text-sm font-medium uppercase tracking-wider">
                LaCascade Timeless
              </span>
            </div>
            {/*<h2 className="mt-8 text-5xl font-medium text-white md:text-6xl">
              Signature Experiences
            </h2>
            <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto">
              Curated moments that blend nature, adventure, and serenity.
            </p>*/}
            <h2
              className={`text-5xl md:text-7xl font-light text-white tracking-tight ${cormorant.className}`}
            >
              Signature{" "}
              <span
                className={`italic text-[var(--gold)] ${cormorant.className}`}
              >
                Experiences
              </span>
            </h2>
            <p
              className={`mt-4 text-lg text-white/40 font-light ${cormorant.className}`}
            >
              Curated moments that blend nature, adventure, and serenity.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mt-16 grid gap-10 md:grid-cols-3"
          >
            {experiences.map((exp) => (
              <ExperienceCard
                key={exp.title}
                experience={exp}
                onClick={() => setSelected(exp)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detail + Booking Panel */}
      <AnimatePresence>
        {selected && (
          <DetailPanel
            experience={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
