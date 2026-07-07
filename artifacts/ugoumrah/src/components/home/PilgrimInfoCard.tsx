import { MapPin, Settings, Wind } from "lucide-react";
import { motion } from "framer-motion";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface PilgrimInfoCardProps {
  info: PilgrimInfoSnapshot;
  className?: string;
}

export function PilgrimInfoCard({ info, className }: PilgrimInfoCardProps) {
  const nextPrayerObj = info.prayerTimes.find((p) => p.name === info.nextPrayer);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={"w-[320px] rounded-[24px] border p-5 backdrop-blur-[22px] " + (className ?? "")}
      style={{
        background: "rgba(8,16,26,0.70)",
        borderColor: "rgba(255,255,255,0.10)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.50)",
      }}
    >
      {/* Location + settings */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[13px]" style={{ color: "rgba(255,255,255,0.82)" }}>
          <MapPin className="h-3.5 w-3.5" style={{ color: "#D4AF37" }} />
          {info.location}
        </div>
        <button
          type="button"
          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          <Settings className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Date */}
      <div className="mt-3">
        <p className="font-serif text-[22px] font-semibold text-white leading-tight">
          {info.hijriDate}
        </p>
        <p className="mt-0.5 text-[11px]" style={{ color: "rgba(255,255,255,0.42)" }}>
          {info.gregorianDate}
        </p>
      </div>

      {/* Divider */}
      <div className="my-4 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />

      {/* Next prayer */}
      <div className="flex items-center gap-1.5 mb-1.5">
        <span className="text-[9px] font-bold uppercase tracking-[0.20em]" style={{ color: "rgba(255,255,255,0.40)" }}>
          Next Prayer
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[15px] font-bold text-white">{info.nextPrayer}</span>
        <span className="text-[15px] font-bold" style={{ color: "#D4AF37" }}>{nextPrayerObj?.time}</span>
      </div>

      {/* Prayer times grid */}
      <div className="mt-3 grid grid-cols-5 gap-1">
        {info.prayerTimes.map((p) => {
          const active = p.name === info.nextPrayer;
          return (
            <div
              key={p.name}
              className="flex flex-col items-center gap-1 rounded-[8px] py-2 px-0.5 text-center"
              style={active ? { background: "rgba(212,175,55,0.14)", boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.35)" } : undefined}
            >
              <span
                className="text-[8.5px] uppercase tracking-wide leading-none"
                style={{ color: active ? "#D4AF37" : "rgba(255,255,255,0.38)" }}
              >
                {p.name.slice(0, 3)}
              </span>
              <span
                className="text-[9.5px] font-semibold leading-tight"
                style={{ color: active ? "#fff" : "rgba(255,255,255,0.65)" }}
              >
                {p.time}
              </span>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="my-3 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />

      {/* Weather */}
      <div className="flex items-center justify-between text-[12px]">
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-white">{info.weather.tempC}°C</span>
          <span style={{ color: "rgba(255,255,255,0.45)" }}>{info.weather.condition}</span>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="flex items-center gap-1 font-semibold text-white">
            <Wind className="h-3 w-3 opacity-55" />
            {info.weather.windKph} km/h
          </span>
          <span style={{ color: "rgba(255,255,255,0.45)" }}>{info.weather.windDirection}</span>
        </div>
      </div>
    </motion.div>
  );
}
