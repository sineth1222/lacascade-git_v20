"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
});

// ─── Tangalle coordinates ─────────────────────────────────────────────────────
const LAT = 6.0174;
const LON = 80.7956;
const LOCATION_NAME = "Tangalle, Sri Lanka";

// ─── Types ────────────────────────────────────────────────────────────────────
interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  weatherCode: number;
  isDay: boolean;
}

// ─── WMO weather code → label + emoji ────────────────────────────────────────
function getWeatherInfo(
  code: number,
  isDay: boolean,
): { label: string; emoji: string; gradient: string } {
  if (code === 0)
    return {
      label: "Clear Sky",
      emoji: isDay ? "☀️" : "🌙",
      gradient: isDay
        ? "linear-gradient(135deg, #1a1200, #2a1f00)"
        : "linear-gradient(135deg, #080c1a, #0f1528)",
    };
  if (code <= 2)
    return {
      label: "Partly Cloudy",
      emoji: isDay ? "⛅" : "🌤️",
      gradient: "linear-gradient(135deg, #111510, #1a1f14)",
    };
  if (code <= 3)
    return {
      label: "Overcast",
      emoji: "☁️",
      gradient: "linear-gradient(135deg, #111213, #1a1c1e)",
    };
  if (code <= 49)
    return {
      label: "Foggy",
      emoji: "🌫️",
      gradient: "linear-gradient(135deg, #121414, #1c1e1e)",
    };
  if (code <= 67)
    return {
      label: "Rainy",
      emoji: "🌧️",
      gradient: "linear-gradient(135deg, #0a0e14, #101828)",
    };
  if (code <= 77)
    return {
      label: "Snowy",
      emoji: "❄️",
      gradient: "linear-gradient(135deg, #0d1218, #151e28)",
    };
  if (code <= 82)
    return {
      label: "Rain Showers",
      emoji: "🌦️",
      gradient: "linear-gradient(135deg, #0c1018, #141c26)",
    };
  if (code <= 99)
    return {
      label: "Thunderstorm",
      emoji: "⛈️",
      gradient: "linear-gradient(135deg, #08080f, #100f1a)",
    };
  return {
    label: "Unknown",
    emoji: "🌡️",
    gradient: "linear-gradient(135deg, #111, #1a1a1a)",
  };
}

// ─── Animated weather icon ────────────────────────────────────────────────────
function WeatherEmoji({ emoji, code }: { emoji: string; code: number }) {
  const isRain = code >= 50 && code <= 82;
  const isStorm = code >= 83;
  const isSun = code === 0;

  return (
    <motion.div
      animate={
        isSun
          ? { rotate: [0, 10, -10, 0], scale: [1, 1.05, 1] }
          : isRain
            ? { y: [0, -3, 0] }
            : isStorm
              ? { x: [-2, 2, -2] }
              : { scale: [1, 1.03, 1] }
      }
      transition={{
        duration: isSun ? 4 : 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="text-5xl select-none"
    >
      {emoji}
    </motion.div>
  );
}

// ─── Stat pill ────────────────────────────────────────────────────────────────
function StatPill({
  icon,
  value,
  label,
}: {
  icon: string;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-xl bg-white/5 border border-white/8 px-3 py-2 min-w-[60px]">
      <span className="text-base">{icon}</span>
      <span className="text-xs font-semibold text-white tabular-nums">
        {value}
      </span>
      <span className="text-[9px] uppercase tracking-widest text-white/30">
        {label}
      </span>
    </div>
  );
}

// ─── Main Widget ──────────────────────────────────────────────────────────────
export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const fetchWeather = async () => {
    try {
      setError(false);
      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day` +
        `&wind_speed_unit=kmh&timezone=Asia%2FColombo`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      const c = data.current;

      setWeather({
        temp: Math.round(c.temperature_2m),
        feelsLike: Math.round(c.apparent_temperature),
        humidity: c.relative_humidity_2m,
        windSpeed: Math.round(c.wind_speed_10m),
        description: getWeatherInfo(c.weather_code, c.is_day === 1).label,
        weatherCode: c.weather_code,
        isDay: c.is_day === 1,
      });

      setLastUpdated(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // fetch on mount + every 10 minutes
  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // ── Loading state ──
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-20 right-5 z-[55] rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md px-4 py-3 flex items-center gap-3"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-4 h-4 rounded-full border-2 border-[var(--gold)]/40 border-t-[var(--gold)]"
        />
        <span className="text-xs text-white/40">Loading weather…</span>
      </motion.div>
    );
  }

  // ── Error state ──
  if (error || !weather) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed top-20 right-5 z-[55] rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md px-4 py-3"
      >
        <button
          onClick={fetchWeather}
          className="flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors"
        >
          <span>⚠️</span> Retry weather
        </button>
      </motion.div>
    );
  }

  const { emoji, gradient } = getWeatherInfo(
    weather.weatherCode,
    weather.isDay,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-20 right-5 z-[55]"
    >
      <motion.div
        layout
        className="rounded-2xl border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl cursor-pointer select-none"
        style={{ background: gradient, minWidth: 180 }}
        onClick={() => setExpanded((p) => !p)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {/* ── Collapsed / always-visible row ── */}
        <div className="flex items-center gap-3 px-4 py-3">
          <WeatherEmoji emoji={emoji} code={weather.weatherCode} />

          <div className="flex-1 min-w-0">
            <div className="flex items-end gap-1.5">
              <span className="text-3xl font-light text-white leading-none">
                {weather.temp}°
              </span>
              <span className="text-xs text-white/40 mb-0.5">C</span>
            </div>
            <p
              className={`text-xs text-white/50 truncate ${cormorant.className}`}
            >
              {weather.description}
            </p>
          </div>

          {/* Expand chevron */}
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-white/20 text-xs ml-1"
          >
            ▾
          </motion.span>
        </div>

        {/* ── Expanded details ── */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              {/* Divider */}
              <div
                className="mx-4 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(196,164,86,0.2), transparent)",
                }}
              />

              <div className="px-4 pt-3 pb-4 space-y-3">
                {/* Location */}
                <p
                  className={`text-[10px] text-[var(--gold)]/60 uppercase tracking-widest ${cormorant.className}`}
                >
                  📍 {LOCATION_NAME}
                </p>

                {/* Stat pills */}
                <div className="flex gap-2 flex-wrap">
                  <StatPill
                    icon="🌡️"
                    value={`${weather.feelsLike}°`}
                    label="Feels"
                  />
                  <StatPill
                    icon="💧"
                    value={`${weather.humidity}%`}
                    label="Humid"
                  />
                  <StatPill
                    icon="💨"
                    value={`${weather.windSpeed}`}
                    label="km/h"
                  />
                </div>

                {/* Best time to visit hint */}
                <div className="rounded-xl bg-[var(--gold)]/8 border border-[var(--gold)]/15 px-3 py-2">
                  <p
                    className={`text-xs text-[var(--gold)]/70 italic leading-relaxed ${cormorant.className}`}
                  >
                    {weather.temp >= 27
                      ? "☀️ Perfect beach weather today!"
                      : weather.temp >= 22
                        ? "🌿 Ideal for outdoor experiences."
                        : "🌧️ Cozy indoor vibes at LaCascade."}
                  </p>
                </div>

                {/* Last updated */}
                <div className="flex items-center justify-between">
                  <p className="text-[9px] text-white/15">
                    Updated {lastUpdated}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      fetchWeather();
                    }}
                    className="text-[9px] text-white/20 hover:text-[var(--gold)]/50 transition-colors uppercase tracking-widest"
                  >
                    ↻ Refresh
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
