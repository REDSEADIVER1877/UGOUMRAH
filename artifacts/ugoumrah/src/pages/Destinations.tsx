import { useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, ChevronRight, MapPin, Clock, Globe, CreditCard,
  Thermometer, Plane, Camera, Utensils, ShoppingBag, Star,
  Mountain, Waves, Building2, ChevronLeft,
} from "lucide-react";
import citiesData from "@/data/cities.json";
import type { CityHighlightItem } from "@/types/content";

const cities = citiesData as CityHighlightItem[];

/* ── rich city data ──────────────────────────────────────────────── */
const cityDetails: Record<string, {
  desc: string;
  tags: string[];
  highlights: string[];
  color: string;
}> = {
  makkah: {
    desc: "The holiest city in Islam and the birthplace of the Prophet Muhammad ﷺ. Home to Masjid al-Haram and the sacred Kaaba — the focal point of Muslim prayer across the world.",
    tags: ["Spiritual", "Holy", "Pilgrimage"],
    highlights: ["Masjid al-Haram", "The Kaaba", "Zamzam Well", "Mount Arafat", "Mina", "Muzdalifah"],
    color: "#c9a227",
  },
  madinah: {
    desc: "The City of the Prophet — serene, luminous, and steeped in prophetic history. Madinah holds Al-Masjid an-Nabawi, the second holiest site in Islam.",
    tags: ["Peaceful", "Spiritual", "Historic"],
    highlights: ["Al-Masjid an-Nabawi", "Masjid Quba", "Al-Baqi Cemetery", "Masjid al-Qiblatayn", "Uhud Mountain"],
    color: "#6b8e6e",
  },
  alula: {
    desc: "An open-air museum of ancient civilisations — Nabataean tombs, sandstone canyons, and the UNESCO-listed Hegra. A crown jewel of Saudi Vision 2030.",
    tags: ["Heritage", "UNESCO", "Adventure"],
    highlights: ["Hegra (Mada'in Salih)", "Elephant Rock", "AlUla Old Town", "Dadan Kingdom", "Harrat Viewpoint"],
    color: "#c07a3b",
  },
  "red-sea": {
    desc: "One of the world's most biodiverse marine environments — crystal-clear turquoise waters, pristine coral reefs, and untouched islands along 1,800 km of coastline.",
    tags: ["Nature", "Diving", "Luxury"],
    highlights: ["NEOM Coastline", "Farasan Islands", "Umluj", "Yanbu Waterfront", "Coral Reefs"],
    color: "#2a6b8a",
  },
  riyadh: {
    desc: "Saudi Arabia's dynamic capital — a city of striking contrasts where ancient mud-brick forts stand beside gleaming mega-towers and world-class cultural venues.",
    tags: ["Capital", "Culture", "Modern"],
    highlights: ["Kingdom Centre Tower", "Diriyah", "National Museum", "Boulevard World", "Edge of the World"],
    color: "#8a6b2a",
  },
  jeddah: {
    desc: "The cosmopolitan gateway to the Hijaz — a vibrant port city with a UNESCO-listed historic district, turquoise coastline, and the world's tallest fountain.",
    tags: ["Gateway", "Coastal", "UNESCO"],
    highlights: ["Al-Balad Old Town", "King Fahd Fountain", "Corniche", "Floating Mosque", "Al Shallal Theme Park"],
    color: "#2a7a6b",
  },
};

const experiences = [
  { icon: "🕌", label: "Umrah & Hajj",      desc: "Guided pilgrimage packages for every budget and season",             tag: "Spiritual"  },
  { icon: "🏛",  label: "Ziyarah",           desc: "Visit the most sacred sites of Islamic history",                     tag: "Heritage"   },
  { icon: "🏜",  label: "Heritage & History", desc: "From Nabataean tombs to the ancient Diriyah fortress",               tag: "Culture"    },
  { icon: "🤿",  label: "Red Sea Diving",    desc: "World-class reefs, warm clear waters and marine biodiversity",        tag: "Adventure"  },
  { icon: "🍽",  label: "Saudi Cuisine",     desc: "Kabsa, mandi, saleeg and the richest hospitality in the world",       tag: "Food"       },
  { icon: "🛍",  label: "Luxury Shopping",   desc: "Designer malls, gold souqs and artisan craft markets",                tag: "Leisure"    },
  { icon: "🌙",  label: "Ramadan",           desc: "Experience the holiest month in Islam in the heart of Makkah",        tag: "Spiritual"  },
  { icon: "⛺",  label: "Desert Camping",    desc: "Glamping under the stars in Rub' al Khali — the Empty Quarter",       tag: "Adventure"  },
];

const practicalInfo = [
  { Icon: Globe,       label: "Visa",         value: "Saudi e-Visa",      sub: "Apply online in minutes" },
  { Icon: CreditCard,  label: "Currency",     value: "SAR (﷼)",           sub: "1 USD ≈ 3.75 SAR"        },
  { Icon: Globe,       label: "Language",     value: "Arabic",            sub: "English widely spoken"   },
  { Icon: Clock,       label: "Best Time",    value: "Oct – Apr",         sub: "Cooler, ideal for Umrah" },
  { Icon: Thermometer, label: "Climate",      value: "Hot & Arid",        sub: "Mild winters in Hijaz"   },
  { Icon: Plane,       label: "Entry Ports",  value: "Jeddah & Madinah",  sub: "Direct flights globally" },
];

const stats = [
  { value: "6",    label: "Destinations" },
  { value: "2",    label: "Holy Cities"  },
  { value: "12M+", label: "Pilgrims/year" },
  { value: "4",    label: "UNESCO Sites"  },
];

const featuredHotels = [
  { name: "Swissôtel Makkah",    city: "Makkah",  stars: 5, dist: "50m from Haram",  img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?fm=jpg&q=80&w=600&auto=format&fit=crop" },
  { name: "Raffles Makkah Palace", city: "Makkah", stars: 5, dist: "100m from Haram", img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?fm=jpg&q=80&w=600&auto=format&fit=crop" },
  { name: "Anwar Al Madinah",    city: "Madinah", stars: 5, dist: "300m from Haram",  img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?fm=jpg&q=80&w=600&auto=format&fit=crop" },
];

/* ── page ────────────────────────────────────────────────────────── */

export default function Destinations() {
  return (
    <div style={{ background: "#08131f", color: "#fff", minHeight: "100vh" }}>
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

/* ── Hero ────────────────────────────────────────────────────────── */

function HeroSection() {
  const ref  = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y    = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div ref={ref} style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      {/* Parallax image */}
      <motion.div style={{ y, position: "absolute", inset: "-20% 0 -20%", zIndex: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1706025285718-fcf18cbcd609?fm=jpg&q=85&w=1920&auto=format&fit=crop"
          alt="Saudi Arabia"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(4,10,18,0.92) 0%, rgba(4,10,18,0.60) 50%, rgba(4,10,18,0.30) 100%)" }} />
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(8,19,31,1) 0%, transparent 40%)" }} />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity: fade, position: "relative", zIndex: 10,
        height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "120px 80px 60px", maxWidth: 780 }}>

        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 24,
            fontSize: 12, color: "rgba(191,199,213,0.55)" }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
          <ChevronRight style={{ width: 12, height: 12 }} />
          <span style={{ color: "#D4AF37" }}>Destinations</span>
        </motion.div>

        {/* Eyebrow */}
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.55 }}
          style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.28em",
            color: "#D4AF37", textTransform: "uppercase", marginBottom: 14 }}>
          Discover
        </motion.p>

        {/* Heading */}
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: "'Cormorant Garamond','Playfair Display',Georgia,serif",
            fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 500, color: "#fff",
            lineHeight: 0.92, letterSpacing: "-0.025em", margin: "0 0 24px" }}>
          Saudi<br /><span style={{ color: "#D4AF37" }}>Arabia</span>
        </motion.h1>

        {/* Tags */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.5 }}
          style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {["SPIRITUAL", "HERITAGE", "LUXURY", "PILGRIMAGE"].map(tag => (
            <span key={tag} style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.20em",
              border: "1px solid rgba(212,175,55,0.40)", borderRadius: 4,
              padding: "4px 12px", color: "rgba(212,175,55,0.85)" }}>
              {tag}
            </span>
          ))}
        </motion.div>

        {/* About */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44, duration: 0.55 }}>
          <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.20em",
            color: "rgba(191,199,213,0.45)", textTransform: "uppercase", marginBottom: 8 }}>
            ABOUT
          </p>
          <p style={{ fontSize: 15, color: "rgba(191,199,213,0.85)", lineHeight: 1.70,
            maxWidth: 540, margin: "0 0 32px" }}>
            Saudi Arabia — the cradle of Islam and birthplace of the Prophet Muhammad ﷺ. Home to Makkah and Madinah, two of the holiest cities on earth, alongside ancient desert kingdoms, UNESCO heritage sites, and an emerging world of luxury experiences.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.5 }}
          style={{ display: "flex", gap: 12 }}>
          <a href="#cities" style={{ display: "flex", alignItems: "center", gap: 8,
            border: "1px solid rgba(212,175,55,0.55)", borderRadius: 4,
            padding: "12px 24px", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em",
            color: "#D4AF37", textDecoration: "none", textTransform: "uppercase",
            transition: "all 0.2s ease", background: "rgba(212,175,55,0.06)" }}>
            EXPLORE CITIES <ArrowRight style={{ width: 14, height: 14 }} />
          </a>
          <Link href="/packages" style={{ display: "flex", alignItems: "center", gap: 8,
            border: "1px solid rgba(255,255,255,0.20)", borderRadius: 4,
            padding: "12px 24px", fontSize: 13, fontWeight: 600, letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.80)", textDecoration: "none", textTransform: "uppercase",
            transition: "all 0.2s ease" }}>
            BROWSE PACKAGES <ArrowRight style={{ width: 14, height: 14 }} />
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}
          style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(212,175,55,0.6), transparent)" }} />
      </div>
    </div>
  );
}

/* ── Stats ───────────────────────────────────────────────────────── */

function StatsBar() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.6 }}
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(255,255,255,0.02)",
        display: "flex", justifyContent: "center" }}>
      {stats.map(({ value, label }, i) => (
        <div key={label} style={{ flex: 1, maxWidth: 220, textAlign: "center",
          padding: "28px 20px", borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
          <div style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
            fontSize: 40, fontWeight: 500, color: "#D4AF37", lineHeight: 1 }}>
            {value}
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em",
            color: "rgba(191,199,213,0.50)", textTransform: "uppercase", marginTop: 6 }}>
            {label}
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/* ── Cities ──────────────────────────────────────────────────────── */

function CitiesSection() {
  const [activeCity, setActiveCity] = useState<string | null>(null);

  return (
    <section id="cities" style={{ padding: "96px 0 80px" }}>
      <div style={{ padding: "0 40px" }}>
        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.26em",
            color: "#D4AF37", textTransform: "uppercase", marginBottom: 12 }}>
            Destinations
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
            fontSize: "clamp(36px,4vw,58px)", fontWeight: 500, color: "#fff",
            lineHeight: 1.0, margin: "0 0 16px" }}>
            Sacred Places.<br />Timeless Journeys.
          </h2>
          <p style={{ fontSize: 15, color: "rgba(191,199,213,0.70)", lineHeight: 1.65, maxWidth: 520 }}>
            From the holiest cities in Islam to ancient Nabataean kingdoms and crystal-clear Red Sea — Saudi Arabia holds an extraordinary range of experiences for every pilgrim and traveller.
          </p>
        </motion.div>

        {/* Cities grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {cities.map((city, i) => {
            const detail = cityDetails[city.id];
            return (
              <CityCard key={city.id} city={city} detail={detail} index={i}
                active={activeCity === city.id}
                onEnter={() => setActiveCity(city.id)}
                onLeave={() => setActiveCity(null)} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CityCard({ city, detail, index, active, onEnter, onLeave }: {
  city: CityHighlightItem;
  detail: typeof cityDetails[string];
  index: number;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const isHoly = city.id === "makkah" || city.id === "madinah";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        height: index < 2 ? 480 : 340,
        border: `1px solid ${active ? "rgba(212,175,55,0.45)" : "rgba(255,255,255,0.07)"}`,
        boxShadow: active ? "0 0 40px rgba(212,175,55,0.15), 0 20px 60px rgba(0,0,0,0.45)" : "0 8px 40px rgba(0,0,0,0.30)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        transform: active ? "translateY(-4px)" : "none",
      }}>
      {/* Image */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <img src={city.image} alt={city.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center",
            transform: active ? "scale(1.05)" : "scale(1)", transition: "transform 0.65s ease" }} />
        {/* Gradient overlay */}
        <div style={{ position: "absolute", inset: 0,
          background: active
            ? "linear-gradient(to top, rgba(4,10,18,0.96) 0%, rgba(4,10,18,0.5) 50%, rgba(4,10,18,0.15) 100%)"
            : "linear-gradient(to top, rgba(4,10,18,0.90) 0%, rgba(4,10,18,0.35) 60%, transparent 100%)" }} />
      </div>

      {/* Tags */}
      <div style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: 6 }}>
        {isHoly && (
          <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.16em",
            background: "rgba(212,175,55,0.20)", border: "1px solid rgba(212,175,55,0.50)",
            borderRadius: 4, padding: "3px 8px", color: "#D4AF37" }}>
            HOLY CITY
          </span>
        )}
        {detail?.tags?.slice(0,1).map(t => (
          <span key={t} style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.16em",
            background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 4, padding: "3px 8px", color: "rgba(255,255,255,0.80)" }}>
            {t.toUpperCase()}
          </span>
        ))}
      </div>

      {/* Content */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        justifyContent: "flex-end", padding: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <MapPin style={{ width: 12, height: 12, color: "#D4AF37", flexShrink: 0 }} />
          <span style={{ fontSize: 10.5, color: "rgba(191,199,213,0.60)", fontWeight: 500 }}>
            Saudi Arabia
          </span>
        </div>

        <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
          fontSize: "clamp(26px,2.8vw,38px)", fontWeight: 500, color: "#fff",
          lineHeight: 1.0, margin: "0 0 4px", letterSpacing: "-0.015em" }}>
          {city.title}
        </h3>
        <p style={{ fontSize: 12, color: "rgba(212,175,55,0.75)", fontWeight: 500,
          letterSpacing: "0.06em", margin: "0 0 14px" }}>
          {city.subtitle}
        </p>

        {/* Description — visible on hover */}
        <motion.p
          animate={{ opacity: active ? 1 : 0, height: active ? "auto" : 0, marginBottom: active ? 16 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ fontSize: 13, color: "rgba(191,199,213,0.80)", lineHeight: 1.60,
            overflow: "hidden", margin: 0 }}>
          {detail?.desc}
        </motion.p>

        {/* Highlights — visible on hover */}
        <motion.div
          animate={{ opacity: active ? 1 : 0, height: active ? "auto" : 0, marginBottom: active ? 16 : 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 6, overflow: "hidden" }}>
          {detail?.highlights?.slice(0, 4).map(h => (
            <span key={h} style={{ fontSize: 10, fontWeight: 500, borderRadius: 100,
              padding: "3px 10px", background: "rgba(212,175,55,0.12)",
              border: "1px solid rgba(212,175,55,0.28)", color: "rgba(212,175,55,0.85)" }}>
              {h}
            </span>
          ))}
        </motion.div>

        {/* CTA */}
        <Link href={city.href}
          style={{ display: "inline-flex", alignItems: "center", gap: 8,
            fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: active ? "#D4AF37" : "rgba(255,255,255,0.70)",
            textDecoration: "none", transition: "color 0.2s ease" }}>
          EXPLORE {city.title.toUpperCase()} <ArrowRight style={{ width: 13, height: 13 }} />
        </Link>
      </div>
    </motion.div>
  );
}

/* ── Experiences ─────────────────────────────────────────────────── */

function ExperiencesSection() {
  return (
    <section style={{ padding: "80px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.26em",
              color: "#D4AF37", textTransform: "uppercase", marginBottom: 12 }}>
              What Awaits You
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
              fontSize: "clamp(32px,3.6vw,52px)", fontWeight: 500, color: "#fff",
              lineHeight: 1.05, margin: 0 }}>
              Experiences &<br />Highlights
            </h2>
          </div>
          <Link href="/tours" style={{ display: "flex", alignItems: "center", gap: 6,
            fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: "#D4AF37", textDecoration: "none" }}>
            All experiences <ArrowRight style={{ width: 13, height: 13 }} />
          </Link>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {experiences.map((exp, i) => (
            <motion.div key={exp.label}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              style={{ borderRadius: 18, padding: "28px 22px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                transition: "all 0.25s ease", cursor: "default" }}>
              <div style={{ fontSize: 28, marginBottom: 14 }}>{exp.icon}</div>
              <span style={{ display: "inline-block", marginBottom: 10, fontSize: 9, fontWeight: 700,
                letterSpacing: "0.16em", textTransform: "uppercase",
                background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.24)",
                borderRadius: 4, padding: "2px 8px", color: "rgba(212,175,55,0.75)" }}>
                {exp.tag}
              </span>
              <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
                fontSize: 20, fontWeight: 600, color: "#fff", margin: "0 0 8px", lineHeight: 1.15 }}>
                {exp.label}
              </h3>
              <p style={{ fontSize: 12.5, color: "rgba(191,199,213,0.65)", lineHeight: 1.60, margin: 0 }}>
                {exp.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Practical Info ──────────────────────────────────────────────── */

function PracticalSection() {
  return (
    <section style={{ padding: "80px 0",
      background: "linear-gradient(180deg, transparent 0%, rgba(212,175,55,0.03) 50%, transparent 100%)",
      borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.26em",
            color: "#D4AF37", textTransform: "uppercase", marginBottom: 12 }}>
            Before You Go
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
            fontSize: "clamp(32px,3.6vw,52px)", fontWeight: 500, color: "#fff",
            lineHeight: 1.05, margin: 0 }}>
            Practical Information
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {practicalInfo.map(({ Icon, label, value, sub }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
              style={{ display: "flex", gap: 16, borderRadius: 16, padding: "22px 24px",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.22)" }}>
                <Icon style={{ width: 17, height: 17, color: "#D4AF37" }} />
              </div>
              <div>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em",
                  color: "rgba(191,199,213,0.45)", textTransform: "uppercase", margin: "0 0 4px" }}>
                  {label}
                </p>
                <p style={{ fontSize: 16, fontWeight: 700, color: "#fff", margin: "0 0 2px",
                  fontFamily: "'Cormorant Garamond',Georgia,serif" }}>
                  {value}
                </p>
                <p style={{ fontSize: 12, color: "rgba(191,199,213,0.55)", margin: 0 }}>
                  {sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Hotels ──────────────────────────────────────────────────────── */

function HotelsSection() {
  return (
    <section style={{ padding: "80px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.26em",
              color: "#D4AF37", textTransform: "uppercase", marginBottom: 12 }}>
              Where to Stay
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
              fontSize: "clamp(32px,3.6vw,52px)", fontWeight: 500, color: "#fff",
              lineHeight: 1.05, margin: 0 }}>
              Featured Hotels
            </h2>
          </div>
          <Link href="/hotels" style={{ display: "flex", alignItems: "center", gap: 6,
            fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            color: "#D4AF37", textDecoration: "none" }}>
            All hotels <ArrowRight style={{ width: 13, height: 13 }} />
          </Link>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {featuredHotels.map((hotel, i) => (
            <motion.div key={hotel.name}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              style={{ borderRadius: 20, overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.07)", cursor: "pointer" }}>
              <div style={{ height: 200, overflow: "hidden", position: "relative" }}>
                <img src={hotel.img} alt={hotel.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover",
                    transition: "transform 0.5s ease" }} />
                <div style={{ position: "absolute", top: 12, left: 12,
                  display: "flex", gap: 4 }}>
                  {Array.from({ length: hotel.stars }).map((_, si) => (
                    <Star key={si} style={{ width: 10, height: 10, color: "#D4AF37", fill: "#D4AF37" }} />
                  ))}
                </div>
              </div>
              <div style={{ padding: "20px 20px 22px",
                background: "rgba(255,255,255,0.03)" }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
                  fontSize: 22, fontWeight: 600, color: "#fff", margin: "0 0 4px" }}>
                  {hotel.name}
                </h3>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: "rgba(191,199,213,0.55)" }}>
                    <MapPin style={{ width: 11, height: 11, display: "inline", marginRight: 4 }} />
                    {hotel.city}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#D4AF37",
                    background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.28)",
                    borderRadius: 100, padding: "2px 10px" }}>
                    {hotel.dist}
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

/* ── CTA Banner ──────────────────────────────────────────────────── */

function CTASection() {
  return (
    <section style={{ padding: "80px 40px",
      borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.7 }}
        style={{ maxWidth: 1400, margin: "0 auto", position: "relative",
          borderRadius: 28, overflow: "hidden", textAlign: "center", padding: "80px 40px" }}>
        {/* bg */}
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(135deg,rgba(212,175,55,0.12) 0%,rgba(8,19,31,0.95) 60%)",
          border: "1px solid rgba(212,175,55,0.20)", borderRadius: 28 }} />
        <div style={{ position: "absolute", top: "-50%", left: "50%", transform: "translateX(-50%)",
          width: 600, height: 400,
          background: "radial-gradient(circle, rgba(212,175,55,0.10) 0%, transparent 70%)",
          pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.28em",
            color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>
            Your Journey Awaits
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif",
            fontSize: "clamp(36px,4vw,60px)", fontWeight: 500, color: "#fff",
            lineHeight: 1.05, margin: "0 0 16px" }}>
            Start Planning Your<br />Sacred Journey
          </h2>
          <p style={{ fontSize: 15, color: "rgba(191,199,213,0.70)", lineHeight: 1.65,
            maxWidth: 480, margin: "0 auto 40px" }}>
            Let UGOUmrah guide you every step of the way — from visa to Haram, from arrival to return.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <Link href="/packages" style={{ display: "inline-flex", alignItems: "center", gap: 10,
              background: "linear-gradient(135deg, #F3C969, #D4AF37)",
              borderRadius: 8, padding: "14px 32px", fontSize: 13, fontWeight: 700,
              letterSpacing: "0.10em", color: "#08101a", textDecoration: "none",
              textTransform: "uppercase", boxShadow: "0 0 30px rgba(212,175,55,0.35)" }}>
              Browse Packages <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
            <Link href="/ai-concierge" style={{ display: "inline-flex", alignItems: "center", gap: 10,
              border: "1px solid rgba(255,255,255,0.20)", borderRadius: 8, padding: "14px 32px",
              fontSize: 13, fontWeight: 600, letterSpacing: "0.10em",
              color: "rgba(255,255,255,0.80)", textDecoration: "none", textTransform: "uppercase" }}>
              Ask AI Concierge
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
