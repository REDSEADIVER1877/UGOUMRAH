import { useRef, useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { CityHighlightItem } from "@/types/content";

interface Props {
  cities: CityHighlightItem[];
}

const CARD_W = 230;
const GAP    = 20;
const STEP   = CARD_W + GAP;

export function ExploreSaudiArabiaSection({ cities }: Props) {
  const trackRef                  = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [canLeft,  setCanLeft]    = useState(false);
  const [canRight, setCanRight]   = useState(true);

  const syncState = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const idx = Math.round(t.scrollLeft / STEP);
    setActiveIdx(Math.min(idx, cities.length - 1));
    setCanLeft(t.scrollLeft > 4);
    setCanRight(t.scrollLeft < t.scrollWidth - t.clientWidth - 4);
  }, [cities.length]);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    t.addEventListener("scroll", syncState, { passive: true });
    syncState();
    return () => t.removeEventListener("scroll", syncState);
  }, [syncState]);

  function scrollDir(dir: 1 | -1) {
    trackRef.current?.scrollBy({ left: dir * STEP * 2, behavior: "smooth" });
  }

  return (
    <section
      style={{
        background: "linear-gradient(180deg,#06101a 0%,#08131f 100%)",
        padding: "64px 0 52px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient gold glow — top-left */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -80,
          left: -60,
          width: 500,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(212,175,55,0.07) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Header ── */}
      <div style={{ maxWidth: 1340, margin: "0 auto", padding: "0 28px 32px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.24em",
              color: "#D4AF37",
              textTransform: "uppercase",
              marginBottom: 12,
            }}>
              Explore Saudi Arabia
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond','Georgia',serif",
              fontSize: "clamp(30px,3.2vw,46px)",
              fontWeight: 500,
              color: "#fff",
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              margin: 0,
            }}>
              Sacred Places.<br />Timeless Journeys.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: "flex", alignItems: "center", gap: 10 }}
          >
            <Link
              href="/destinations"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 500,
                color: "#D4AF37",
                textDecoration: "none",
                transition: "opacity 0.2s",
                marginRight: 8,
              }}
            >
              View all destinations <ArrowRight size={14} />
            </Link>

            {/* Prev */}
            <ArrowBtn dir="left" disabled={!canLeft} onClick={() => scrollDir(-1)} />
            {/* Next */}
            <ArrowBtn dir="right" disabled={!canRight} onClick={() => scrollDir(1)} />
          </motion.div>
        </div>
      </div>

      {/* ── Card track ── */}
      <div style={{ maxWidth: 1340, margin: "0 auto", padding: "0 28px" }}>
        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: GAP,
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            paddingBottom: 4,
            cursor: "grab",
          }}
        >
          {cities.map((city, i) => (
            <CityCard key={city.id} city={city} index={i} />
          ))}
        </div>
      </div>

      {/* ── Dot indicators ── */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 28 }}>
        {cities.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => {
              trackRef.current?.scrollTo({ left: i * STEP, behavior: "smooth" });
            }}
            style={{
              width: i === activeIdx ? 22 : 6,
              height: 6,
              borderRadius: 3,
              background: i === activeIdx ? "#D4AF37" : "rgba(255,255,255,0.18)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.35s cubic-bezier(.22,.61,.36,1)",
            }}
          />
        ))}
      </div>
    </section>
  );
}

/* ── Arrow button ── */
function ArrowBtn({ dir, disabled, onClick }: { dir: "left" | "right"; disabled: boolean; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label={dir === "left" ? "Previous" : "Next"}
      style={{
        width: 40,
        height: 40,
        borderRadius: "50%",
        border: `1px solid ${hov && !disabled ? "rgba(212,175,55,0.5)" : "rgba(255,255,255,0.12)"}`,
        background: hov && !disabled ? "rgba(212,175,55,0.1)" : "rgba(255,255,255,0.04)",
        color: disabled ? "rgba(255,255,255,0.2)" : "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "default" : "pointer",
        transition: "all 0.22s ease",
        backdropFilter: "blur(8px)",
        flexShrink: 0,
      }}
    >
      {dir === "left" ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
    </button>
  );
}

/* ── Single card ── */
function CityCard({ city, index }: { city: CityHighlightItem; index: number }) {
  const [hov, setHov] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{ scrollSnapAlign: "start", flexShrink: 0 }}
    >
      <Link
        href={city.href}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: "flex",
          flexDirection: "column",
          width: CARD_W,
          height: 310,
          borderRadius: 20,
          overflow: "hidden",
          position: "relative",
          border: `1px solid ${hov ? "rgba(212,175,55,0.45)" : "rgba(255,255,255,0.08)"}`,
          boxShadow: hov
            ? "0 8px 40px rgba(0,0,0,0.55), 0 0 24px rgba(212,175,55,0.12)"
            : "0 4px 24px rgba(0,0,0,0.4)",
          transform: hov ? "translateY(-6px)" : "translateY(0)",
          transition: "transform 0.38s cubic-bezier(.22,.61,.36,1), box-shadow 0.38s ease, border-color 0.38s ease",
          textDecoration: "none",
          cursor: "pointer",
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
            transform: hov ? "scale(1.07)" : "scale(1)",
            transition: "transform 0.6s cubic-bezier(.22,.61,.36,1)",
          }}
        />

        {/* Gradient overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(5,12,22,0.96) 0%, rgba(5,12,22,0.45) 40%, rgba(5,12,22,0.05) 75%, transparent 100%)",
        }} />

        {/* Gold shimmer on hover */}
        {hov && (
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg,rgba(212,175,55,0.06) 0%,transparent 60%)",
            pointerEvents: "none",
          }} />
        )}

        {/* Text */}
        <div style={{
          position: "relative",
          zIndex: 1,
          marginTop: "auto",
          padding: "18px 18px 20px",
        }}>
          {/* Gold accent line */}
          <div style={{
            width: hov ? 32 : 20,
            height: 2,
            background: "#D4AF37",
            borderRadius: 1,
            marginBottom: 10,
            transition: "width 0.35s ease",
          }} />
          <h3 style={{
            fontFamily: "'Inter',sans-serif",
            fontSize: 17,
            fontWeight: 700,
            color: "#fff",
            margin: "0 0 4px",
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
          }}>
            {city.title}
          </h3>
          <p style={{
            fontFamily: "'Inter',sans-serif",
            fontSize: 12,
            color: "rgba(191,199,213,0.85)",
            margin: 0,
            lineHeight: 1.3,
          }}>
            {city.subtitle}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export default ExploreSaudiArabiaSection;
