import { MapPin, Settings, Sun, Wind, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface PilgrimInfoCardProps {
  info: PilgrimInfoSnapshot;
  className?: string;
}

function MosqueIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 40 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 28, height: 22, ...style }}
    >
      {/* Left minaret */}
      <rect x="1" y="11" width="4" height="16" rx="2" />
      <path d="M1 11 Q3 6 5 11 Z" />
      <rect x="0" y="9" width="6" height="2" rx="1" opacity="0.8" />
      {/* Right minaret */}
      <rect x="35" y="11" width="4" height="16" rx="2" />
      <path d="M35 11 Q37 6 39 11 Z" />
      <rect x="34" y="9" width="6" height="2" rx="1" opacity="0.8" />
      {/* Main central dome */}
      <path d="M8 27 V18 Q8 8 20 8 Q32 8 32 18 V27 Z" />
      {/* Inner arch opening */}
      <path d="M14 27 V22 Q14 17 20 17 Q26 17 26 22 V27 Z" opacity="0.25" fill="#000" />
      {/* Dome finial */}
      <circle cx="20" cy="7" r="1.4" />
      <rect x="19.2" y="3" width="1.6" height="4" rx="0.8" />
      <circle cx="20" cy="2.4" r="1" />
    </svg>
  );
}

function formatTime(raw: string): string {
  const parts = raw.trim().split(" ");
  if (parts.length !== 2) return raw;
  const [hhmm, ampm] = parts;
  const [h, m] = hhmm.split(":");
  return `${h.padStart(2, "0")}:${m} ${ampm.toUpperCase()}`;
}

export function PilgrimInfoCard({ info, className }: PilgrimInfoCardProps) {
  const nextPrayerObj = info.prayerTimes.find((p) => p.name === info.nextPrayer);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.90, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className={"w-[340px] rounded-[28px] border " + (className ?? "")}
      style={{
        background: "rgba(10,18,30,0.72)",
        backdropFilter: "blur(36px) saturate(1.5)",
        WebkitBackdropFilter: "blur(36px) saturate(1.5)",
        borderColor: "rgba(255,255,255,0.08)",
        boxShadow: [
          "0 28px 80px rgba(0,0,0,0.60)",
          "0 4px 24px rgba(0,0,0,0.40)",
          "inset 0 1px 0 rgba(255,255,255,0.09)",
        ].join(", "),
        padding: "20px 22px 18px",
      }}
    >
      {/* ── Location + Settings ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2" style={{ color: "rgba(255,255,255,0.88)" }}>
          <MapPin
            style={{ width: 14, height: 14, color: "#D4AF37", flexShrink: 0 }}
            strokeWidth={2.5}
          />
          <span style={{ fontSize: 12.5, fontWeight: 500, letterSpacing: "0.01em" }}>
            {info.location}
          </span>
        </div>
        <button
          type="button"
          className="flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
          style={{ width: 28, height: 28, color: "rgba(255,255,255,0.32)" }}
        >
          <Settings style={{ width: 14, height: 14 }} strokeWidth={1.8} />
        </button>
      </div>

      {/* ── Date ── */}
      <div style={{ marginTop: 14 }}>
        <p
          className="font-serif font-bold text-white leading-tight"
          style={{ fontSize: 22, letterSpacing: "-0.01em" }}
        >
          {info.hijriDate}
        </p>
        <p
          style={{
            marginTop: 3,
            fontSize: 11.5,
            color: "rgba(255,255,255,0.40)",
            fontWeight: 400,
          }}
        >
          {info.gregorianDate}
        </p>
      </div>

      {/* ── Divider ── */}
      <div
        style={{
          margin: "14px 0 12px",
          height: 1,
          background: "rgba(255,255,255,0.07)",
        }}
      />

      {/* ── Next Prayer label ── */}
      <div className="flex items-center gap-1.5" style={{ marginBottom: 8 }}>
        <RefreshCw
          style={{ width: 11, height: 11, color: "#D4AF37" }}
          strokeWidth={2.5}
        />
        <span
          style={{
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.38)",
          }}
        >
          Next Prayer
        </span>
      </div>

      {/* ── Next Prayer value ── */}
      <div className="flex items-center gap-2.5">
        <MosqueIcon style={{ color: "#D4AF37" }} />
        <span
          className="font-bold text-white"
          style={{ fontSize: 18, letterSpacing: "0.01em" }}
        >
          {info.nextPrayer}{" "}
          <span style={{ color: "#D4AF37" }}>
            {nextPrayerObj ? formatTime(nextPrayerObj.time) : ""}
          </span>
        </span>
      </div>

      {/* ── Prayer times row ── */}
      <div
        className="grid grid-cols-5"
        style={{ marginTop: 14, gap: "0 2px" }}
      >
        {info.prayerTimes.map((p) => {
          const active = p.name === info.nextPrayer;
          return (
            <div
              key={p.name}
              className="flex flex-col items-center"
              style={{ paddingBottom: 4 }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: active ? 600 : 400,
                  color: active ? "#D4AF37" : "rgba(255,255,255,0.38)",
                  letterSpacing: "0.01em",
                  marginBottom: 4,
                }}
              >
                {p.name}
              </span>
              {/* Gold underline for active */}
              <div
                style={{
                  width: "80%",
                  height: 1.5,
                  background: active ? "#D4AF37" : "transparent",
                  marginBottom: 4,
                  borderRadius: 1,
                }}
              />
              <span
                style={{
                  fontSize: 9.5,
                  fontWeight: active ? 600 : 400,
                  color: active ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.55)",
                  letterSpacing: "0.01em",
                  lineHeight: 1.3,
                  textAlign: "center",
                }}
              >
                {formatTime(p.time)}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Divider ── */}
      <div
        style={{
          margin: "12px 0 12px",
          height: 1,
          background: "rgba(255,255,255,0.07)",
        }}
      />

      {/* ── Weather ── */}
      <div className="flex items-start justify-between">
        {/* Temperature */}
        <div className="flex items-center gap-2.5">
          <Sun
            style={{ width: 20, height: 20, color: "#D4AF37", flexShrink: 0 }}
            strokeWidth={1.8}
          />
          <div className="flex flex-col" style={{ gap: 1 }}>
            <span
              className="font-semibold text-white"
              style={{ fontSize: 13, lineHeight: 1.2 }}
            >
              {info.weather.tempC}°C
            </span>
            <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.40)" }}>
              {info.weather.condition}
            </span>
          </div>
        </div>

        {/* Wind */}
        <div className="flex items-center gap-2.5">
          <Wind
            style={{ width: 18, height: 18, color: "rgba(255,255,255,0.45)", flexShrink: 0 }}
            strokeWidth={1.8}
          />
          <div className="flex flex-col items-start" style={{ gap: 1 }}>
            <span
              className="font-semibold text-white"
              style={{ fontSize: 13, lineHeight: 1.2 }}
            >
              {info.weather.windKph} km/h
            </span>
            <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.40)" }}>
              {info.weather.windDirection}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
