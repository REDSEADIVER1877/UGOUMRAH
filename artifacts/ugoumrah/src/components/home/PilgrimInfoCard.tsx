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
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.90, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className={"w-[330px] rounded-[32px] border p-5 " + (className ?? "")}
      style={{
        background: "rgba(8,16,26,0.68)",
        backdropFilter: "blur(32px) saturate(1.4)",
        WebkitBackdropFilter: "blur(32px) saturate(1.4)",
        borderColor: "rgba(255,255,255,0.07)",
        boxShadow: [
          "0 24px 72px rgba(0,0,0,0.55)",
          "0 4px 24px rgba(0,0,0,0.40)",
          "inset 0 1px 1px rgba(255,255,255,0.08)",
          "inset 0 0 32px rgba(212,175,55,0.03)",
        ].join(", "),
      }}
    >
      {/* Location + settings */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[12.5px]" style={{ color: "rgba(255,255,255,0.80)" }}>
          <MapPin className="h-3.5 w-3.5" style={{ color: "#D4AF37" }} />
          {info.location}
        </div>
        <button
          type="button"
          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          style={{ color: "rgba(255,255,255,0.30)" }}
        >
          <Settings className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Date */}
      <div className="mt-3">
        <p className="font-serif text-[23px] font-semibold text-white leading-tight">
          {info.hijriDate}
        </p>
        <p className="mt-0.5 text-[11px]" style={{ color: "rgba(255,255,255,0.38)" }}>
          {info.gregorianDate}
        </p>
      </div>

      {/* Divider */}
      <div className="my-4 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />

      {/* Next prayer */}
      <div className="flex items-center gap-1.5 mb-1.5">
        <span className="text-[9px] font-bold uppercase tracking-[0.22em]" style={{ color: "rgba(255,255,255,0.36)" }}>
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
              className="flex flex-col items-center gap-1 rounded-[10px] py-2 px-0.5 text-center"
              style={
                active
                  ? {
                      background: "rgba(212,175,55,0.12)",
                      boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.30)",
                    }
                  : undefined
              }
            >
              <span
                className="text-[8.5px] uppercase tracking-wide leading-none"
                style={{ color: active ? "#D4AF37" : "rgba(255,255,255,0.35)" }}
              >
                {p.name.slice(0, 3)}
              </span>
              <span
                className="text-[9.5px] font-semibold leading-tight"
                style={{ color: active ? "#fff" : "rgba(255,255,255,0.60)" }}
              >
                {p.time}
              </span>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="my-3 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />

      {/* Weather */}
      <div className="flex items-center justify-between text-[12px]">
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-white">{info.weather.tempC}°C</span>
          <span style={{ color: "rgba(255,255,255,0.42)" }}>{info.weather.condition}</span>
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <span className="flex items-center gap-1 font-semibold text-white">
            <Wind className="h-3 w-3 opacity-50" />
            {info.weather.windKph} km/h
          </span>
          <span style={{ color: "rgba(255,255,255,0.42)" }}>{info.weather.windDirection}</span>
        </div>
      </div>
    </motion.div>
  );
}
