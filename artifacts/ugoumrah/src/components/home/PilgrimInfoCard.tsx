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
 * weather, and today's prayer times. All values are static mock data; no
 * live prayer-time/weather API is wired up yet (see architecture decisions).
 */
export function PilgrimInfoCard({ info, className }: PilgrimInfoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: motionTokens.duration.slow, delay: 0.4, ease: motionTokens.ease.entrance }}
      className={
        "w-full max-w-sm rounded-[1.75rem] border border-white/20 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-2xl " +
        (className ?? "")
      }
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-white/80">
          <MapPin className="h-4 w-4" />
          {info.location}
        </div>
        <div className="flex items-center gap-1.5 text-sm text-white/80">
          <Sun className="h-4 w-4" />
          {info.weather.tempC}°C
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <p className="font-serif text-xl">{info.hijriDate}</p>
        <p className="text-xs text-white/60">{info.gregorianDate}</p>
      </div>

      <div className="mt-5 h-px w-full bg-white/15" />

      <div className="mt-5 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-white/50">
          <Moon className="h-3.5 w-3.5 text-[hsl(var(--heritage-gold))]" />
          Next: {info.nextPrayer}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-5 gap-2">
        {info.prayerTimes.map((prayer) => (
          <div
            key={prayer.name}
            className={
              "flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-center " +
              (prayer.name === info.nextPrayer
                ? "bg-[hsl(var(--heritage-gold))]/20 ring-1 ring-[hsl(var(--heritage-gold))]/40"
                : "")
            }
          >
            <span className="text-[0.65rem] uppercase tracking-wide text-white/60">
              {prayer.name}
            </span>
            <span className="text-xs font-medium text-white">{prayer.time}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
