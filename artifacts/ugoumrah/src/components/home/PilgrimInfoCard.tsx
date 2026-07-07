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
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 30, height: 26, flexShrink: 0, ...style }}
    >
      {/* Left minaret shaft */}
      <rect x="1.5" y="13" width="2.5" height="9" rx="1.25" />
      {/* Left minaret pointed cap */}
      <path d="M1.5 13 L2.75 9.5 L4 13 Z" />
      {/* Left minaret balcony */}
      <rect x="1" y="12" width="3.5" height="1.2" rx="0.6" />

      {/* Right minaret shaft */}
      <rect x="20" y="13" width="2.5" height="9" rx="1.25" />
      {/* Right minaret pointed cap */}
      <path d="M20 13 L21.25 9.5 L22.5 13 Z" />
      {/* Right minaret balcony */}
      <rect x="19.5" y="12" width="3.5" height="1.2" rx="0.6" />

      {/* Main building base */}
      <rect x="5" y="16" width="14" height="6" rx="0.5" />

      {/* Central dome */}
      <path d="M6.5 16 C6.5 11.2 9.0 8 12 8 C15.0 8 17.5 11.2 17.5 16 Z" />

      {/* Dome finial stem */}
      <rect x="11.6" y="5.2" width="0.8" height="2.8" rx="0.4" />
      {/* Dome finial ball */}
      <circle cx="12" cy="4.8" r="1.1" />

      {/* Arch door (dark cutout effect) */}
      <path
        d="M10.5 22 L10.5 19 C10.5 17.619 11.172 17 12 17 C12.828 17 13.5 17.619 13.5 19 L13.5 22 Z"
        fill="rgba(0,0,0,0.30)"
      />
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
      className={"w-[358px] rounded-[28px] border " + (className ?? "")}
      style={{
        background: "rgba(10,18,30,0.74)",
        backdropFilter: "blur(36px) saturate(1.5)",
        WebkitBackdropFilter: "blur(36px) saturate(1.5)",
        borderColor: "rgba(255,255,255,0.08)",
        boxShadow: [
          "0 28px 80px rgba(0,0,0,0.60)",
          "0 4px 24px rgba(0,0,0,0.40)",
          "inset 0 1px 0 rgba(255,255,255,0.09)",
        ].join(", "),
        padding: "22px 24px 20px",
      }}
    >
      {/* ── Location + Settings ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2" style={{ color: "rgba(255,255,255,0.88)" }}>
          <MapPin
            style={{ width: 14, height: 14, color: "#D4AF37", flexShrink: 0 }}
            strokeWidth={2.5}
          />
          <span style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.01em" }}>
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
      <div style={{ marginTop: 16 }}>
        <p
          className="font-serif font-bold text-white leading-tight"
          style={{ fontSize: 26, letterSpacing: "-0.015em" }}
        >
          {info.hijriDate}
        </p>
        <p
          style={{
            marginTop: 4,
            fontSize: 12,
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
          margin: "16px 0 14px",
          height: 1,
          background: "rgba(255,255,255,0.08)",
        }}
      />

      {/* ── Next Prayer label ── */}
      <div className="flex items-center gap-1.5" style={{ marginBottom: 10 }}>
        <RefreshCw
          style={{ width: 11, height: 11, color: "#D4AF37" }}
          strokeWidth={2.5}
        />
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.20em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.38)",
          }}
        >
          Next Prayer
        </span>
      </div>

      {/* ── Next Prayer value ── */}
      <div className="flex items-center gap-3">
        <MosqueIcon style={{ color: "#D4AF37" }} />
        <span
          className="font-bold text-white"
          style={{ fontSize: 20, letterSpacing: "0.005em", lineHeight: 1 }}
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
        style={{ marginTop: 16 }}
      >
        {info.prayerTimes.map((p) => {
          const active = p.name === info.nextPrayer;
          return (
            <div
              key={p.name}
              className="flex flex-col items-center"
              style={{ gap: 0 }}
            >
              {/* Name */}
              <span
                style={{
                  fontSize: 11,
                  fontWeight: active ? 600 : 400,
                  color: active ? "#D4AF37" : "rgba(255,255,255,0.38)",
                  letterSpacing: "0.01em",
                  lineHeight: 1,
                  marginBottom: 5,
                }}
              >
                {p.name}
              </span>
              {/* Gold underline bar — active only */}
              <div
                style={{
                  width: "72%",
                  height: 1.5,
                  background: active ? "#D4AF37" : "transparent",
                  borderRadius: 1,
                  marginBottom: 5,
                }}
              />
              {/* Time */}
              <span
                style={{
                  fontSize: 10,
                  fontWeight: active ? 600 : 400,
                  color: active ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.55)",
                  letterSpacing: "0.005em",
                  lineHeight: 1.2,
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
          margin: "14px 0 14px",
          height: 1,
          background: "rgba(255,255,255,0.08)",
        }}
      />

      {/* ── Weather ── */}
      <div className="flex items-center justify-between">
        {/* Temperature */}
        <div className="flex items-center gap-2.5">
          <Sun
            style={{ width: 22, height: 22, color: "#D4AF37", flexShrink: 0 }}
            strokeWidth={1.6}
          />
          <div className="flex flex-col" style={{ gap: 2 }}>
            <span
              className="font-semibold text-white"
              style={{ fontSize: 14, lineHeight: 1 }}
            >
              {info.weather.tempC}°C
            </span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.40)", lineHeight: 1 }}>
              {info.weather.condition}
            </span>
          </div>
        </div>

        {/* Wind */}
        <div className="flex items-center gap-2.5">
          <Wind
            style={{ width: 20, height: 20, color: "rgba(255,255,255,0.50)", flexShrink: 0 }}
            strokeWidth={1.6}
          />
          <div className="flex flex-col" style={{ gap: 2 }}>
            <span
              className="font-semibold text-white"
              style={{ fontSize: 14, lineHeight: 1 }}
            >
              {info.weather.windKph} km/h
            </span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.40)", lineHeight: 1 }}>
              {info.weather.windDirection}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
