"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

// ─── Config ───────────────────────────────────────────────────────────────────
const WHATSAPP_NUMBER = "94705089955";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello LaCascade! I'd like to know more about your experiences and availability. 🌿",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
const LAT = 6.0174;
const LON = 80.7956;

// ─── Weather helpers ──────────────────────────────────────────────────────────
interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
}

function getWeatherEmoji(code: number, isDay: boolean) {
  if (code === 0) return isDay ? "☀️" : "🌙";
  if (code <= 2) return "⛅";
  if (code <= 3) return "☁️";
  if (code <= 49) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 82) return "🌦️";
  if (code <= 99) return "⛈️";
  return "🌡️";
}

function getWeatherHint(temp: number) {
  if (temp >= 27) return "Perfect beach weather today!";
  if (temp >= 22) return "Ideal for outdoor experiences.";
  return "Cozy indoor vibes at LaCascade.";
}

// ─── Pulse ring ───────────────────────────────────────────────────────────────
function PulseRing({
  delay = 0,
  color = "rgba(196,164,86,0.3)",
}: {
  delay?: number;
  color?: string;
}) {
  return (
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{ backgroundColor: color }}
      animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, delay, ease: "easeOut" }}
    />
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);

  // appear after 2s
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(t);
  }, []);

  // fetch weather
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const url =
          `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
          `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day` +
          `&wind_speed_unit=kmh&timezone=Asia%2FColombo`;
        const res = await fetch(url);
        const data = await res.json();
        const c = data.current;
        setWeather({
          temp: Math.round(c.temperature_2m),
          feelsLike: Math.round(c.apparent_temperature),
          humidity: c.relative_humidity_2m,
          windSpeed: Math.round(c.wind_speed_10m),
          weatherCode: c.weather_code,
          isDay: c.is_day === 1,
        });
      } catch {
        // silent fail
      } finally {
        setWeatherLoading(false);
      }
    };
    fetchWeather();
    const interval = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const weatherEmoji = weather
    ? getWeatherEmoji(weather.weatherCode, weather.isDay)
    : "🌡️";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className="fixed bottom-10 right-8 flex flex-col items-end gap-3"
          style={{ zIndex: 99999 }}
        >
          {/* ── Popup panel ── */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 16,
                  scale: 0.92,
                  originX: 1,
                  originY: 1,
                }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
                className="w-72 rounded-2xl z-1000 overflow-hidden border border-white/10 shadow-2xl"
                style={{ background: "#0c0c0c", zIndex: 99999 }}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-[var(--gold)]" />
                    <span
                      className={`text-xs uppercase tracking-widest text-[var(--gold)]/70 ${cormorant.className}`}
                    >
                      LaCascade
                    </span>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full p-1 hover:bg-white/10 transition-colors"
                  >
                    <X size={14} className="text-white/40" />
                  </button>
                </div>

                {/* ── Weather card ── */}
                <div className="px-4 pt-4 pb-3">
                  <p
                    className={`text-[10px] uppercase tracking-widest text-white/25 mb-2 ${cormorant.className}`}
                  >
                    📍 Tangalle, Sri Lanka
                  </p>

                  {weatherLoading ? (
                    <div className="flex items-center gap-3 py-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-4 h-4 rounded-full border-2 border-[var(--gold)]/30 border-t-[var(--gold)]"
                      />
                      <span className="text-xs text-white/30">
                        Fetching weather…
                      </span>
                    </div>
                  ) : weather ? (
                    <>
                      {/* Temp row */}
                      <div className="flex items-center gap-3 mb-3">
                        <motion.span
                          className="text-4xl"
                          animate={{ scale: [1, 1.06, 1] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          {weatherEmoji}
                        </motion.span>
                        <div>
                          <div className="flex items-end gap-1">
                            <span className="text-3xl font-light text-white leading-none">
                              {weather.temp}°
                            </span>
                            <span className="text-xs text-white/30 mb-0.5">
                              C
                            </span>
                          </div>
                          <p
                            className={`text-xs text-white/40 italic ${cormorant.className}`}
                          >
                            Feels like {weather.feelsLike}°C
                          </p>
                        </div>

                        {/* Stats */}
                        <div className="ml-auto flex flex-col gap-1 text-right">
                          <span className="text-[10px] text-white/30">
                            💧 {weather.humidity}%
                          </span>
                          <span className="text-[10px] text-white/30">
                            💨 {weather.windSpeed} km/h
                          </span>
                        </div>
                      </div>

                      {/* Hint */}
                      <div className="rounded-xl bg-[var(--gold)]/8 border border-[var(--gold)]/12 px-3 py-2 mb-1">
                        <p
                          className={`text-xs text-[var(--gold)]/60 italic ${cormorant.className}`}
                        >
                          ✨ {getWeatherHint(weather.temp)}
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-white/30 py-2">
                      Weather unavailable
                    </p>
                  )}
                </div>

                {/* Divider */}
                <div className="mx-4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* ── WhatsApp section ── */}
                <div className="px-4 py-3">
                  {/* Chat bubble */}
                  <div className="flex items-start gap-2.5 mb-3">
                    <div
                      className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white mt-0.5"
                      style={{
                        background: "linear-gradient(135deg, #25D366, #128C7E)",
                      }}
                    >
                      LC
                    </div>
                    <div
                      className="rounded-2xl rounded-tl-sm px-3 py-2.5 flex-1"
                      style={{
                        background: "#1a1a1a",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <p
                        className={`text-xs text-white/80 leading-relaxed ${cormorant.className}`}
                      >
                        Hi there! 👋 Ready to plan your perfect getaway?
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                        <span className="text-[9px] text-white/20">
                          Online now
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-xl py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110 active:scale-95"
                    style={{
                      background: "linear-gradient(135deg, #25D366, #128C7E)",
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Main FAB button ── */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setOpen((p) => !p)}
            aria-label="Open LaCascade quick actions"
            className="relative w-14 h-14 rounded-full shadow-2xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #2a1f00, #C4A456, #8a6a2a)",
              zIndex: 99999,
            }}
          >
            {/* Pulse rings when closed */}
            {!open && (
              <>
                <PulseRing delay={0} />
                <PulseRing delay={1} />
              </>
            )}

            {/* Icon swap: weather emoji ↔ X */}
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={22} className="text-black" />
                </motion.div>
              ) : (
                <motion.div
                  key="icon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center leading-none"
                >
                  {weather ? (
                    <>
                      <span className="text-xl leading-none">
                        {weatherEmoji}
                      </span>
                      <span className="text-[9px] font-bold text-black/80 leading-none mt-0.5">
                        {weather.temp}°
                      </span>
                    </>
                  ) : (
                    <Sparkles size={22} className="text-black" />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
