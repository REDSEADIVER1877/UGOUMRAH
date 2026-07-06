import { MapPin, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import type { PilgrimInfoSnapshot } from "@/types/content";
import { motionTokens } from "@/lib/design-tokens";

interface PilgrimInfoCardProps {
  info: PilgrimInfoSnapshot;
  className?: string;
}

/**
 * Floating glassmorphism card shown over the hero — location, hijri date,
 * weather, and today's prayer times, per exact reference spec: rounded
 * 32px, 24px blur, rgba(17,24,39,.60) background, 1px rgba(255,255,255,.08)
 * border. All values are static mock data; no live prayer-time/weather API
 * is wired up yet (see architecture decisions).
 */
export function PilgrimInfoCard({ info, className }: PilgrimInfoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: motionTokens.duration.slow, delay: 0.4, ease: motionTokens.ease.entrance }}
      className={"w-full max-w-sm rounded-[32px] border p-6 text-[var(--home-text-primary)] backdrop-blur-[24px] " + (className ?? "")}
      style={{
        background: "rgba(17, 24, 39, 0.60)",
        borderColor: "rgba(255, 255, 255, 0.08)",
        boxShadow: "var(--home-shadow-glass)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
          <MapPin className="h-4 w-4" />
          {info.location}
        </div>
        <div className="flex items-center gap-1.5 text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
          <Sun className="h-4 w-4" />
          {info.weather.tempC}°C
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <p className="font-serif text-xl">{info.hijriDate}</p>
        <p className="text-xs text-[var(--home-text-muted)]">{info.gregorianDate}</p>
      </div>

      <div className="mt-5 h-px w-full" style={{ background: "rgba(255,255,255,0.08)" }} />

      <div className="mt-5 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[var(--home-text-muted)]">
          <Moon className="h-3.5 w-3.5 text-[var(--home-gold-primary)]" />
          Next prayer: {info.nextPrayer} {info.prayerTimes.find((p) => p.name === info.nextPrayer)?.time}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-2">
        {info.prayerTimes.map((prayer) => (
          <div
            key={prayer.name}
            className="flex flex-col items-center gap-1 rounded-[12px] px-1 py-2 text-center"
            style={
              prayer.name === info.nextPrayer
                ? { background: "rgba(212, 175, 55, 0.15)", boxShadow: "inset 0 0 0 1px rgba(212, 175, 55, 0.35)" }
                : undefined
            }
          >
            <span className="text-[0.65rem] uppercase tracking-wide text-[var(--home-text-muted)]">
              {prayer.name}
            </span>
            <span className="text-xs font-medium text-[var(--home-text-primary)]">{prayer.time}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs" style={{ color: "rgba(255,255,255,0.72)" }}>
        <span>{info.weather.condition}</span>
        <span>Wind {info.weather.windKph} km/h</span>
      </div>
    </motion.div>
  );
}
