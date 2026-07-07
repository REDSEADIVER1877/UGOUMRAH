import { MapPin, Settings, Wind } from "lucide-react";
import { motion } from "framer-motion";
import type { PilgrimInfoSnapshot } from "@/types/content";
import { motionTokens } from "@/lib/design-tokens";

interface PilgrimInfoCardProps {
  info: PilgrimInfoSnapshot;
  className?: string;
}

/**
 * Floating glassmorphism card — right side of the hero — matching the reference
 * screenshot exactly:
 * – Location + settings icon in header row
 * – Hijri date (large serif) + Gregorian date (muted)
 * – Next prayer label + name/time
 * – 5-column prayer time grid (active prayer highlighted gold)
 * – Weather row: temp + condition | wind speed + direction
 */
export function PilgrimInfoCard({ info, className }: PilgrimInfoCardProps) {
  const nextPrayerObj = info.prayerTimes.find(
    (p) => p.name === info.nextPrayer,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: motionTokens.duration.slow,
        delay: 0.4,
        ease: motionTokens.ease.entrance,
      }}
      className={
        "w-full max-w-[340px] rounded-[28px] border p-5 text-[var(--home-text-primary)] backdrop-blur-[24px] " +
        (className ?? "")
      }
      style={{
        background: "rgba(10, 20, 35, 0.72)",
        borderColor: "rgba(255, 255, 255, 0.10)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
      }}
    >
      {/* Row 1 — location + settings */}
      <div className="flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-1.5 text-sm"
          style={{ color: "rgba(255,255,255,0.80)" }}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--home-gold-primary)" }} />
          {info.location}
        </div>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          style={{ color: "rgba(255,255,255,0.40)" }}
        >
          <Settings className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Row 2 — Hijri date + Gregorian */}
      <div className="mt-3">
        <p className="font-serif text-[22px] font-semibold leading-tight text-white">
          {info.hijriDate}
        </p>
        <p className="mt-0.5 text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
          {info.gregorianDate}
        </p>
      </div>

      {/* Divider */}
      <div
        className="my-4 h-px w-full"
        style={{ background: "rgba(255,255,255,0.08)" }}
      />

      {/* Row 3 — Next prayer label */}
      <div className="flex items-center gap-2">
        <span
          className="text-[9px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          Next Prayer
        </span>
      </div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-base font-bold text-white">
          {info.nextPrayer}
        </span>
        <span
          className="text-base font-bold"
          style={{ color: "var(--home-gold-primary)" }}
        >
          {nextPrayerObj?.time}
        </span>
      </div>

      {/* Prayer times grid */}
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {info.prayerTimes.map((prayer) => {
          const isNext = prayer.name === info.nextPrayer;
          return (
            <div
              key={prayer.name}
              className="flex flex-col items-center gap-1 rounded-[10px] px-1 py-2 text-center"
              style={
                isNext
                  ? {
                      background: "rgba(212,175,55,0.14)",
                      boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.38)",
                    }
                  : undefined
              }
            >
              <span
                className="text-[9px] uppercase tracking-wide"
                style={{ color: isNext ? "var(--home-gold-primary)" : "rgba(255,255,255,0.40)" }}
              >
                {prayer.name.slice(0, 3)}
              </span>
              <span
                className="text-[10px] font-semibold leading-tight"
                style={{ color: isNext ? "#fff" : "rgba(255,255,255,0.70)" }}
              >
                {prayer.time}
              </span>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div
        className="my-3 h-px w-full"
        style={{ background: "rgba(255,255,255,0.08)" }}
      />

      {/* Weather row */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-white">
            {info.weather.tempC}°C
          </span>
          <span style={{ color: "rgba(255,255,255,0.50)" }}>
            {info.weather.condition}
          </span>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="flex items-center gap-1 font-semibold text-white">
            <Wind className="h-3 w-3 opacity-60" />
            {info.weather.windKph} km/h
          </span>
          <span style={{ color: "rgba(255,255,255,0.50)" }}>
            {info.weather.windDirection ?? ""}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
