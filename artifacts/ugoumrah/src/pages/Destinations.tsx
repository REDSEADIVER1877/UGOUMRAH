import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Star, Globe, CreditCard, Clock, Thermometer, Plane } from "lucide-react";
import citiesData from "@/data/cities.json";
import type { CityHighlightItem } from "@/types/content";

const cities = citiesData as CityHighlightItem[];

const cityDetails: Record<string, { desc: string; tags: string[]; highlights: string[] }> = {
  makkah:   { desc: "The holiest city in Islam — home to Masjid al-Haram and the sacred Kaaba, the focal point of Muslim prayer across the world.", tags: ["Spiritual","Holy","Pilgrimage"],  highlights: ["Masjid al-Haram","The Kaaba","Zamzam Well","Mount Arafat","Mina"] },
  madinah:  { desc: "The City of the Prophet — serene and steeped in prophetic history. Home to Al-Masjid an-Nabawi, the second holiest site in Islam.", tags: ["Peaceful","Historic","Spiritual"], highlights: ["Al-Masjid an-Nabawi","Masjid Quba","Uhud Mountain","Al-Baqi Cemetery"] },
  alula:    { desc: "An open-air museum of ancient civilisations — Nabataean tombs, sandstone canyons, and the UNESCO-listed Hegra.", tags: ["Heritage","UNESCO","Adventure"],  highlights: ["Hegra (Mada'in Salih)","Elephant Rock","AlUla Old Town","Dadan Kingdom"] },
  "red-sea":{ desc: "One of the world's most biodiverse marine environments — crystal-clear waters, pristine coral reefs, and untouched islands.", tags: ["Nature","Diving","Luxury"],     highlights: ["Farasan Islands","Umluj","NEOM Coastline","Yanbu Waterfront"] },
  riyadh:   { desc: "Saudi Arabia's dynamic capital — striking contrasts where ancient mud-brick forts stand beside gleaming mega-towers.", tags: ["Capital","Culture","Modern"],    highlights: ["Diriyah","Kingdom Centre","National Museum","Edge of the World"] },
  jeddah:   { desc: "The cosmopolitan gateway to the Hijaz — a vibrant port city with a UNESCO-listed historic district and world-class waterfront.", tags: ["Gateway","Coastal","UNESCO"],   highlights: ["Al-Balad Old Town","King Fahd Fountain","The Corniche","Floating Mosque"] },
};

const experiences = [
  { icon: "🕌", label: "Umrah & Hajj",       desc: "Guided pilgrimage packages for every budget and season",      tag: "SPIRITUAL"  },
  { icon: "🏛",  label: "Ziyarah",            desc: "Visit the most sacred sites in Islamic history",               tag: "HERITAGE"   },
  { icon: "🏜",  label: "Heritage & History", desc: "From Nabataean tombs to the ancient Diriyah fortress",         tag: "CULTURE"    },
  { icon: "🤿",  label: "Red Sea Diving",     desc: "World-class reefs and crystal-clear warm waters",              tag: "ADVENTURE"  },
  { icon: "🍽",  label: "Saudi Cuisine",      desc: "Kabsa, mandi and the richest hospitality in the world",        tag: "FOOD"       },
  { icon: "⛺",  label: "Desert Camping",     desc: "Glamping under stars in Rub' al Khali — the Empty Quarter",    tag: "ADVENTURE"  },
  { icon: "🛍",  label: "Luxury Shopping",    desc: "Designer malls, gold souqs and artisan craft markets",         tag: "LEISURE"    },
  { icon: "🌙",  label: "Ramadan",            desc: "Experience the holiest month in the heart of Makkah",          tag: "SPIRITUAL"  },
];

const practicalInfo = [
  { Icon: Globe,       label: "Visa",        value: "Saudi e-Visa",    sub: "Apply online in minutes"    },
  { Icon: CreditCard,  label: "Currency",    value: "SAR (﷼)",         sub: "1 USD ≈ 3.75 SAR"           },
  { Icon: Globe,       label: "Language",    value: "Arabic",          sub: "English widely spoken"      },
  { Icon: Clock,       label: "Best Time",   value: "Oct – Apr",       sub: "Cooler, ideal for Umrah"    },
  { Icon: Thermometer, label: "Climate",     value: "Hot & Arid",      sub: "Mild winters in Hijaz"      },
  { Icon: Plane,       label: "Entry Ports", value: "Jeddah & Madinah",sub: "Direct flights globally"    },
];

const featuredHotels = [
  { name: "Swissôtel Makkah",     city: "Makkah",  stars: 5, dist: "50m from Haram",  img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?fm=jpg&q=80&w=600&auto=format&fit=crop" },
  { name: "Raffles Makkah Palace",city: "Makkah",  stars: 5, dist: "100m from Haram", img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?fm=jpg&q=80&w=600&auto=format&fit=crop" },
  { name: "Anwar Al Madinah",     city: "Madinah", stars: 5, dist: "300m from Haram", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?fm=jpg&q=80&w=600&auto=format&fit=crop" },
];

/* ── helpers ──────────────────────────────────────────────────────── */
const DARK = "#08131f";
const GOLD = "#D4AF37";
const GOLD_LT = "#F3C969";
const TEXT = "#ffffff";
const MUTED = "rgba(191,199,213,0.70)";
const BORDER = "rgba(255,255,255,0.10)";

/* ══════════════════════════════════════════════════════════════════ */
export default function Destinations() {
  return (
    <div style={{ background: DARK, color: TEXT, minHeight: "100vh" }}>
      <HeroSection />
      <StatsBar />
      <CitiesSection />
      <ExperiencesSection />
      <PracticalSection />
      <HotelsSection />
      <CTASection />
    </div>
  );
}

/* ── HERO ─────────────────────────────────────────────────────────── */
function HeroSection() {
  const [activeThumb, setActiveThumb] = useState<string | null>(null);

  return (
    <div style={{ position: "relative", height: "100vh", minHeight: 700, overflow: "hidden" }}>

      {/* Background image */}
      <img
        src="/hero-makkah.png"
        alt="Saudi Arabia"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center" }}
      />
      {/* Dark overlay — left heavy so content reads clearly */}
      <div style={{ position: "absolute", inset: 0,
        background: "linear-gradient(to right, rgba(4,10,18,0.88) 0%, rgba(4,10,18,0.55) 55%, rgba(4,10,18,0.25) 100%)" }} />
      {/* Bottom fade */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "35%",
        background: "linear-gradient(to top, rgba(8,19,31,1) 0%, transparent 100%)" }} />

      {/* ── Main content — positioned centre-left like the reference ── */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center",
        padding: "120px 72px 80px" }}>
        <motion.div style={{ maxWidth: 520 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>

          {/* Brand eyebrow — "GALACTICA TRAVEL" equivalent */}
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
            style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.28em",
              color: GOLD, textTransform: "uppercase", margin: "0 0 18px" }}>
            UGO UMRAH
          </motion.p>

          {/* Country name — very large, dominant */}
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.70, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Cormorant Garamond','Playfair Display',Georgia,serif",
              fontSize: "clamp(68px,9vw,108px)", fontWeight: 400, color: TEXT,
              lineHeight: 0.90, letterSpacing: "-0.02em", margin: "0 0 22px" }}>
            Saudi<br />
            <span style={{ color: GOLD }}>Arabia</span>
          </motion.h1>

          {/* Tags — exactly like the reference */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.50 }}
            style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "0 0 28px" }}>
            {["SPIRITUAL", "HERITAGE", "LUXURY", "PILGRIMAGE"].map(tag => (
              <span key={tag} style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em",
                border: `1px solid rgba(212,175,55,0.50)`, borderRadius: 3,
                padding: "4px 11px", color: "rgba(212,175,55,0.90)" }}>
                {tag}
              </span>
            ))}
          </motion.div>

          {/* About */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.55 }}>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.22em",
              color: "rgba(191,199,213,0.50)", textTransform: "uppercase", margin: "0 0 10px" }}>
              ABOUT
            </p>
            <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.72,
              margin: "0 0 36px", maxWidth: 460 }}>
              Saudi Arabia — the cradle of Islam and birthplace of the Prophet Muhammad ﷺ. Home to Makkah and Madinah, two of the holiest cities on earth, alongside ancient desert kingdoms, UNESCO heritage sites, and an emerging world of luxury experiences.
            </p>
          </motion.div>

          {/* CTA Buttons — matching reference style exactly */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.50 }}
            style={{ display: "flex", flexDirection: "column", gap: 10, width: "fit-content" }}>
            <a href="#cities" style={{ display: "inline-flex", alignItems: "center", gap: 10,
              background: "rgba(212,175,55,0.15)", border: `1px solid ${GOLD}`,
              padding: "13px 26px", fontSize: 12, fontWeight: 700, letterSpacing: "0.14em",
              color: GOLD_LT, textDecoration: "none", textTransform: "uppercase",
              transition: "all 0.2s ease" }}>
              EXPLORE CITIES
              <ArrowRight style={{ width: 14, height: 14 }} />
            </a>
            <Link href="/packages" style={{ display: "inline-flex", alignItems: "center", gap: 10,
              background: "rgba(255,255,255,0.06)", border: `1px solid ${BORDER}`,
              padding: "13px 26px", fontSize: 12, fontWeight: 700, letterSpacing: "0.14em",
              color: "rgba(255,255,255,0.80)", textDecoration: "none", textTransform: "uppercase",
              transition: "all 0.2s ease" }}>
              EXPLORE PACKAGES
              <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Right side destination thumbnails ── */}
      <motion.div
        initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.50, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "absolute", right: 0, top: 0, bottom: 0,
          width: 148, display: "flex", flexDirection: "column",
          background: "rgba(4,10,18,0.70)", backdropFilter: "blur(16px)",
          borderLeft: "1px solid rgba(255,255,255,0.07)" }}>
        {cities.map((city) => (
          <Link key={city.id} href="/destinations"
            onMouseEnter={() => setActiveThumb(city.id)}
            onMouseLeave={() => setActiveThumb(null)}
            style={{ flex: 1, position: "relative", overflow: "hidden", display: "block",
              borderBottom: "1px solid rgba(255,255,255,0.06)", textDecoration: "none",
              minHeight: 80 }}>
            <img src={city.image} alt={city.title}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover",
                filter: activeThumb === city.id ? "brightness(0.85)" : "brightness(0.50)",
                transition: "filter 0.3s ease",
                transform: activeThumb === city.id ? "scale(1.08)" : "scale(1)",
              }} />
            <div style={{ position: "absolute", inset: 0,
              background: activeThumb === city.id
                ? "linear-gradient(to top, rgba(4,10,18,0.80) 0%, transparent 60%)"
                : "linear-gradient(to top, rgba(4,10,18,0.90) 0%, transparent 50%)" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "8px 10px" }}>
              {activeThumb === city.id && (
                <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                  style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.16em",
                    color: GOLD, textTransform: "uppercase", marginBottom: 2 }}>
                  {city.subtitle}
                </motion.div>
              )}
              <p style={{ fontSize: 11.5, fontWeight: 700, color: TEXT, margin: 0,
                fontFamily: "'Cormorant Garamond',Georgia,serif" }}>
                {city.title}
              </p>
            </div>
            {/* Active indicator */}
            {activeThumb === city.id && (
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0,
                width: 3, background: GOLD }} />
            )}
          </Link>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 10 }}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}
          style={{ width: 1, height: 40,
            background: "linear-gradient(to bottom, rgba(212,175,55,0.70), transparent)",
            margin: "0 auto" }} />
      </div>
    </div>
  );
}

/* ── STATS ────────────────────────────────────────────────────────── */
function StatsBar() {
  const stats = [
    { value: "6",    label: "Destinations"  },
    { value: "2",    label: "Holy Cities"   },
    { value: "12M+", label: "Pilgrims/year" },
    { value: "4",    label: "UNESCO Sites"  },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true }} transition={{ duration: 0.6 }}
      style={{ display: "flex", borderTop: `1px solid ${BORDER}`,
        borderBottom: `1px solid ${BORDER}`, background: "rgba(255,255,255,0.015)" }}>
      {stats.map(({ value, label }, i) => (
        <div key={label} style={{ flex: 1, textAlign: "center", padding: "28px 16px",
          borderRight: i < stats.length - 1 ? `1px solid ${BORDER}` : "none" }}>
          <div style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
            fontSize: 42, fontWeight: 500, color: GOLD, lineHeight: 1 }}>
            {value}
          </div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.16em",
            color: "rgba(191,199,213,0.45)", textTransform: "uppercase", marginTop: 6 }}>
            {label}
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/* ── CITIES ───────────────────────────────────────────────────────── */
function CitiesSection() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="cities" style={{ padding: "88px 0 80px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 72px" }}>

        {/* Section header */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            marginBottom: 52, borderBottom: `1px solid ${BORDER}`, paddingBottom: 24 }}>
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.26em",
              color: GOLD, textTransform: "uppercase", margin: "0 0 10px" }}>
              Explore
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
              fontSize: "clamp(36px,4.2vw,58px)", fontWeight: 400, color: TEXT,
              lineHeight: 0.95, margin: 0 }}>
              Destinations
            </h2>
          </div>
          <p style={{ fontSize: 14, color: MUTED, maxWidth: 380, lineHeight: 1.65,
            textAlign: "right", margin: 0 }}>
            From the holiest cities in Islam to ancient Nabataean kingdoms and crystal-clear Red Sea.
          </p>
        </motion.div>

        {/* Cities grid — editorial, no card backgrounds */}
        <div style={{ display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "480px 360px",
          gap: 2 }}>
          {cities.map((city, i) => {
            const detail = cityDetails[city.id];
            const isHoly = city.id === "makkah" || city.id === "madinah";
            const isHov  = hovered === city.id;
            return (
              <motion.div key={city.id}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.60, delay: i * 0.07 }}
                onMouseEnter={() => setHovered(city.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ position: "relative", overflow: "hidden", cursor: "pointer",
                  outline: isHov ? `1px solid ${GOLD}` : "1px solid transparent",
                  outlineOffset: -1, transition: "outline-color 0.3s ease" }}>

                {/* Image */}
                <img src={city.image} alt={city.title}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
                    objectFit: "cover", objectPosition: "center",
                    transform: isHov ? "scale(1.06)" : "scale(1)",
                    transition: "transform 0.65s ease",
                    filter: isHov ? "brightness(0.75)" : "brightness(0.60)" }} />

                {/* Gradient */}
                <div style={{ position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(4,10,18,0.94) 0%, rgba(4,10,18,0.20) 55%, transparent 100%)" }} />

                {/* Holy city badge */}
                {isHoly && (
                  <div style={{ position: "absolute", top: 16, left: 16,
                    fontSize: 9, fontWeight: 700, letterSpacing: "0.18em",
                    border: `1px solid rgba(212,175,55,0.60)`,
                    padding: "3px 10px", color: GOLD, textTransform: "uppercase" }}>
                    HOLY CITY
                  </div>
                )}

                {/* Content */}
                <div style={{ position: "absolute", inset: 0,
                  display: "flex", flexDirection: "column", justifyContent: "flex-end",
                  padding: "0 24px 24px" }}>

                  {/* Tags */}
                  <motion.div animate={{ opacity: isHov ? 1 : 0, y: isHov ? 0 : 8 }}
                    transition={{ duration: 0.28 }}
                    style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                    {detail?.tags.map(t => (
                      <span key={t} style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.14em",
                        border: `1px solid rgba(212,175,55,0.40)`,
                        padding: "2px 9px", color: "rgba(212,175,55,0.80)",
                        textTransform: "uppercase" }}>
                        {t}
                      </span>
                    ))}
                  </motion.div>

                  {/* City name */}
                  <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
                    fontSize: "clamp(24px,2.8vw,38px)", fontWeight: 400, color: TEXT,
                    lineHeight: 1.0, margin: "0 0 4px", letterSpacing: "-0.01em" }}>
                    {city.title}
                  </h3>
                  <p style={{ fontSize: 12, color: isHov ? GOLD : "rgba(191,199,213,0.55)",
                    fontWeight: 500, letterSpacing: "0.07em", margin: "0 0 12px",
                    transition: "color 0.25s ease" }}>
                    {city.subtitle}
                  </p>

                  {/* Description on hover */}
                  <motion.p animate={{ opacity: isHov ? 1 : 0, height: isHov ? "auto" : 0 }}
                    transition={{ duration: 0.28 }}
                    style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.60,
                      margin: isHov ? "0 0 14px" : "0", overflow: "hidden" }}>
                    {detail?.desc}
                  </motion.p>

                  {/* Highlights on hover */}
                  <motion.div animate={{ opacity: isHov ? 1 : 0, height: isHov ? "auto" : 0 }}
                    transition={{ duration: 0.28, delay: 0.05 }}
                    style={{ display: "flex", flexWrap: "wrap", gap: 5,
                      marginBottom: isHov ? 14 : 0, overflow: "hidden" }}>
                    {detail?.highlights.slice(0,3).map(h => (
                      <span key={h} style={{ fontSize: 10, padding: "2px 8px",
                        border: `1px solid rgba(255,255,255,0.15)`,
                        color: "rgba(255,255,255,0.65)" }}>
                        {h}
                      </span>
                    ))}
                  </motion.div>

                  <Link href={city.href}
                    style={{ display: "inline-flex", alignItems: "center", gap: 7,
                      fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
                      color: isHov ? GOLD_LT : "rgba(255,255,255,0.60)",
                      textDecoration: "none", textTransform: "uppercase",
                      transition: "color 0.25s ease" }}>
                    EXPLORE <ArrowRight style={{ width: 12, height: 12 }} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── EXPERIENCES ──────────────────────────────────────────────────── */
function ExperiencesSection() {
  return (
    <section style={{ padding: "80px 0", borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 72px" }}>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            marginBottom: 52, borderBottom: `1px solid ${BORDER}`, paddingBottom: 24 }}>
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.26em",
              color: GOLD, textTransform: "uppercase", margin: "0 0 10px" }}>What Awaits You</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
              fontSize: "clamp(36px,4.2vw,58px)", fontWeight: 400, color: TEXT,
              lineHeight: 0.95, margin: 0 }}>
              Experiences & Highlights
            </h2>
          </div>
          <Link href="/tours" style={{ display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: GOLD,
            textDecoration: "none", textTransform: "uppercase" }}>
            ALL EXPERIENCES <ArrowRight style={{ width: 12, height: 12 }} />
          </Link>
        </motion.div>

        {/* Grid — editorial two columns of items */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
          {experiences.map(({ icon, label, desc, tag }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              style={{ display: "flex", gap: 20, padding: "28px 0",
                borderBottom: `1px solid ${BORDER}`,
                borderRight: i % 2 === 0 ? `1px solid ${BORDER}` : "none",
                paddingRight: i % 2 === 0 ? 40 : 0,
                paddingLeft: i % 2 === 1 ? 40 : 0 }}>
              <div style={{ fontSize: 32, lineHeight: 1, flexShrink: 0, paddingTop: 2 }}>
                {icon}
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
                    fontSize: 22, fontWeight: 600, color: TEXT, margin: 0 }}>
                    {label}
                  </h3>
                  <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.16em",
                    border: `1px solid rgba(212,175,55,0.35)`,
                    padding: "2px 8px", color: "rgba(212,175,55,0.70)",
                    textTransform: "uppercase" }}>
                    {tag}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PRACTICAL INFO ───────────────────────────────────────────────── */
function PracticalSection() {
  return (
    <section style={{ padding: "80px 0", borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 72px" }}>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginBottom: 52, borderBottom: `1px solid ${BORDER}`, paddingBottom: 24 }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.26em",
            color: GOLD, textTransform: "uppercase", margin: "0 0 10px" }}>Before You Go</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
            fontSize: "clamp(36px,4.2vw,58px)", fontWeight: 400, color: TEXT,
            lineHeight: 0.95, margin: 0 }}>
            Practical Information
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0 }}>
          {practicalInfo.map(({ Icon, label, value, sub }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
              style={{ padding: "32px 32px 32px 0",
                borderBottom: i < 3 ? `1px solid ${BORDER}` : "none",
                borderRight: (i + 1) % 3 !== 0 ? `1px solid ${BORDER}` : "none",
                paddingLeft: i % 3 !== 0 ? 32 : 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, display: "flex", alignItems: "center",
                  justifyContent: "center", border: `1px solid rgba(212,175,55,0.30)` }}>
                  <Icon style={{ width: 15, height: 15, color: GOLD }} />
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.20em",
                  color: "rgba(191,199,213,0.45)", textTransform: "uppercase" }}>
                  {label}
                </span>
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
                fontSize: 28, fontWeight: 500, color: TEXT, margin: "0 0 4px", lineHeight: 1 }}>
                {value}
              </p>
              <p style={{ fontSize: 13, color: MUTED, margin: 0 }}>{sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── HOTELS ───────────────────────────────────────────────────────── */
function HotelsSection() {
  return (
    <section style={{ padding: "80px 0", borderTop: `1px solid ${BORDER}` }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 72px" }}>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            marginBottom: 52, borderBottom: `1px solid ${BORDER}`, paddingBottom: 24 }}>
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.26em",
              color: GOLD, textTransform: "uppercase", margin: "0 0 10px" }}>Where to Stay</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
              fontSize: "clamp(36px,4.2vw,58px)", fontWeight: 400, color: TEXT,
              lineHeight: 0.95, margin: 0 }}>
              Featured Hotels
            </h2>
          </div>
          <Link href="/hotels" style={{ display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: GOLD,
            textDecoration: "none", textTransform: "uppercase" }}>
            ALL HOTELS <ArrowRight style={{ width: 12, height: 12 }} />
          </Link>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
          {featuredHotels.map(({ name, city, stars, dist, img }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.10 }}
              style={{ cursor: "pointer", overflow: "hidden" }}>
              <div style={{ height: 220, overflow: "hidden", position: "relative" }}>
                <img src={img} alt={name}
                  style={{ width: "100%", height: "100%", objectFit: "cover",
                    transition: "transform 0.55s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.06)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
                <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 3 }}>
                  {Array.from({ length: stars }).map((_, si) => (
                    <Star key={si} style={{ width: 10, height: 10, color: GOLD, fill: GOLD }} />
                  ))}
                </div>
              </div>
              <div style={{ padding: "18px 0 24px",
                borderBottom: `1px solid ${BORDER}` }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
                  fontSize: 24, fontWeight: 500, color: TEXT, margin: "0 0 6px" }}>
                  {name}
                </h3>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: MUTED }}>
                    <MapPin style={{ width: 11, height: 11, display: "inline", marginRight: 4 }} />
                    {city}
                  </span>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: GOLD,
                    border: `1px solid rgba(212,175,55,0.35)`, padding: "2px 10px",
                    letterSpacing: "0.06em" }}>
                    {dist}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA ──────────────────────────────────────────────────────────── */
function CTASection() {
  return (
    <section style={{ padding: "100px 72px",
      borderTop: `1px solid ${BORDER}`,
      background: "linear-gradient(180deg, transparent 0%, rgba(212,175,55,0.04) 100%)" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.70 }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.28em",
            color: GOLD, textTransform: "uppercase", marginBottom: 18 }}>
            YOUR JOURNEY AWAITS
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
            fontSize: "clamp(42px,5vw,72px)", fontWeight: 400, color: TEXT,
            lineHeight: 0.95, margin: "0 0 20px", letterSpacing: "-0.02em" }}>
            Start Planning Your<br />Sacred Journey
          </h2>
          <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.72,
            maxWidth: 480, margin: "0 auto 44px" }}>
            Let UGOUmrah guide every step — from visa to Haram, from arrival to return.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
            <Link href="/packages" style={{ display: "inline-flex", alignItems: "center", gap: 10,
              background: GOLD, padding: "15px 34px", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", color: "#08101a", textDecoration: "none",
              textTransform: "uppercase" }}>
              BROWSE PACKAGES <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
            <Link href="/ai-concierge" style={{ display: "inline-flex", alignItems: "center", gap: 10,
              border: `1px solid ${BORDER}`, padding: "15px 34px", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.14em", color: "rgba(255,255,255,0.75)",
              textDecoration: "none", textTransform: "uppercase" }}>
              ASK AI CONCIERGE
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
