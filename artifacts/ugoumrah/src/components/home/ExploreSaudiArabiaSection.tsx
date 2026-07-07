import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Waves, Mountain, Landmark, Globe, MapPin } from "lucide-react";
import type { CityHighlightItem } from "@/types/content";

interface Props {
  cities: CityHighlightItem[];
}

const CITY_ICONS: Record<string, React.ReactNode> = {
  makkah:  <Building2 size={20} />,
  madinah: <Landmark size={20} />,
  alula:   <Mountain size={20} />,
  "red-sea": <Waves size={20} />,
  riyadh:  <Globe size={20} />,
  jeddah:  <MapPin size={20} />,
};

export function ExploreSaudiArabiaSection({ cities }: Props) {
  const top    = cities.slice(0, 2);
  const middle = cities.slice(2, 5);
  const last   = cities.slice(5);

  return (
    <section
      style={{
        background: "linear-gradient(180deg,#06101a 0%,#08131f 100%)",
        padding: "80px 0 72px",
      }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 40px" }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          {/* Eyebrow with decorative lines */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            marginBottom: 20,
          }}>
            <div style={{ flex: "0 0 48px", height: 1, background: "#C9A84C" }} />
            <span style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#C9A84C",
              textTransform: "uppercase",
              fontFamily: "'Inter',sans-serif",
            }}>
              Explore Saudi Arabia
            </span>
            <div style={{ flex: "0 0 48px", height: 1, background: "#C9A84C" }} />
          </div>

          {/* Main heading */}
          <h2 style={{
            fontFamily: "'Cormorant Garamond','Georgia',serif",
            fontSize: "clamp(38px,4.5vw,62px)",
            fontWeight: 700,
            lineHeight: 1.05,
            margin: "0 0 18px",
          }}>
            <span style={{ display: "block", color: "#fff" }}>Sacred Places.</span>
            <span style={{ display: "block", color: "#C9A84C" }}>Timeless Journeys.</span>
          </h2>

          {/* Subtitle */}
          <p style={{
            fontFamily: "'Inter',sans-serif",
            fontSize: 15,
            color: "rgba(191,199,213,0.75)",
            lineHeight: 1.65,
            maxWidth: 480,
            margin: "0 auto",
          }}>
            Discover the most blessed cities and breathtaking destinations.<br />
            Your spiritual journey begins here.
          </p>
        </motion.div>

        {/* ── Top row: 2 large cards ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginBottom: 16,
        }}>
          {top.map((city, i) => (
            <CityCard key={city.id} city={city} index={i} large />
          ))}
        </div>

        {/* ── Middle row: 3 cards ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
          marginBottom: 16,
        }}>
          {middle.map((city, i) => (
            <CityCard key={city.id} city={city} index={i + 2} large={false} />
          ))}
        </div>

        {/* ── Last row: 1 full-width card ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
          {last.map((city, i) => (
            <CityCard key={city.id} city={city} index={i + 5} large fullWidth />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ── Single card ── */
function CityCard({ city, index, large, fullWidth = false }: { city: CityHighlightItem; index: number; large: boolean; fullWidth?: boolean }) {
  const [hov, setHov] = useState(false);
  const icon = CITY_ICONS[city.id] ?? <Building2 size={20} />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        height: fullWidth ? 320 : large ? 340 : 260,
        cursor: "pointer",
        boxShadow: hov
          ? "0 16px 48px rgba(0,0,0,0.28)"
          : "0 4px 20px rgba(0,0,0,0.14)",
        transition: "box-shadow 0.35s ease",
      }}
    >
      {/* Photo */}
      <img
        src={city.image}
        alt={city.title}
        loading="lazy"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: hov ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.65s cubic-bezier(.22,.61,.36,1)",
        }}
      />

      {/* Dark gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to top, rgba(5,10,20,0.95) 0%, rgba(5,10,20,0.55) 45%, rgba(5,10,20,0.15) 75%, transparent 100%)",
      }} />

      {/* Gold shimmer on hover */}
      {hov && (
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg,rgba(201,168,76,0.08) 0%,transparent 55%)",
          pointerEvents: "none",
          transition: "opacity 0.3s",
        }} />
      )}

      {/* Top-left icon */}
      <div style={{
        position: "absolute",
        top: 16,
        left: 16,
        width: 38,
        height: 38,
        borderRadius: 10,
        background: "rgba(20,28,40,0.72)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#C9A84C",
      }}>
        {icon}
      </div>

      {/* Card content — bottom */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: large ? "20px 20px 20px" : "16px 16px 16px",
        zIndex: 1,
      }}>
        {/* City name */}
        <h3 style={{
          fontFamily: "'Inter',sans-serif",
          fontSize: large ? 22 : 17,
          fontWeight: 700,
          color: "#fff",
          margin: "0 0 3px",
          lineHeight: 1.15,
          letterSpacing: "-0.01em",
        }}>
          {city.title}
        </h3>

        {/* Tagline in gold italic */}
        <p style={{
          fontFamily: "'Cormorant Garamond','Georgia',serif",
          fontSize: large ? 14 : 13,
          fontStyle: "italic",
          color: "#C9A84C",
          margin: "0 0 12px",
          lineHeight: 1.3,
        }}>
          {city.tagline ?? city.subtitle}
        </p>

        {/* Features list */}
        {city.features && city.features.length > 0 && (
          <ul style={{
            listStyle: "none",
            margin: "0 0 14px",
            padding: 0,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}>
            {city.features.map((f) => (
              <li key={f} style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontFamily: "'Inter',sans-serif",
                fontSize: large ? 12 : 11,
                color: "rgba(220,228,240,0.88)",
                lineHeight: 1.3,
              }}>
                <span style={{
                  width: 5,
                  height: 5,
                  borderRadius: 1,
                  background: "#C9A84C",
                  flexShrink: 0,
                  transform: "rotate(45deg)",
                }} />
                {f}
              </li>
            ))}
          </ul>
        )}

        {/* CTA button */}
        <Link
          href={city.href}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            paddingInline: large ? 16 : 13,
            paddingBlock: large ? 8 : 6,
            borderRadius: 999,
            background: hov ? "#C9A84C" : "rgba(201,168,76,0.85)",
            color: "#111",
            fontFamily: "'Inter',sans-serif",
            fontSize: large ? 12 : 11,
            fontWeight: 700,
            letterSpacing: "0.01em",
            textDecoration: "none",
            transition: "background 0.25s ease",
            whiteSpace: "nowrap",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          Explore {city.title}
          <ArrowRight size={large ? 12 : 11} />
        </Link>
      </div>
    </motion.div>
  );
}

export default ExploreSaudiArabiaSection;
