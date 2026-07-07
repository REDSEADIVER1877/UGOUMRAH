import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  Search, SlidersHorizontal, Sparkles, Star, Heart,
  GitCompare, ChevronDown, ChevronRight, ChevronLeft, Check,
  MapPin, Clock, Users, Plane, Hotel, Train, Shield,
  Globe, Wifi, Calendar, ArrowRight,
  Zap, Navigation, MessageCircle,
  BookOpen, CreditCard, X, Map,
} from "lucide-react";

/* ─── Design tokens ──────────────────────────────────────────────── */
const G  = "#D4AF37";
const GL = "#F3C969";
const NAVY = "#08131F";
const GLASS = {
  background: "rgba(17,24,39,0.65)",
  backdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.08)",
} as const;

/* ─── Mock data ──────────────────────────────────────────────────── */

const pkgData = [
  {
    id: "p1",
    badge: "Best Seller", badgeColor: G,
    title: "Classic Umrah — 7 Nights",
    desc: "The most popular choice for first-time pilgrims. Direct flight, guided Umrah support, and hotel steps from the Haram.",
    duration: 7, cities: ["Makkah", "Madinah"],
    hotel: { name: "Hilton Suites Makkah", stars: 4, walkMin: 8 },
    includes: { flights: true, visa: true, transfers: true, meals: "Breakfast", train: false, guide: true, sim: false },
    highlights: ["Kaaba View Room", "4★ Hotel", "Guided Umrah", "Return Flights"],
    journey: ["London", "Jeddah", "Makkah", "Madinah", "Return"],
    originalPrice: 1899, price: 1599, currency: "GBP",
    installments: { per: 533, months: 3 },
    availability: 8, rating: 4.8, reviews: 312,
    image: "https://images.unsplash.com/photo-1547719032-9cd0e5f20bc2?fm=jpg&q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p2",
    badge: "Family", badgeColor: "#60a5fa",
    title: "Family Umrah — 10 Nights",
    desc: "Designed for families with children, offering connecting rooms, child-friendly meals, and dedicated family support.",
    duration: 10, cities: ["Makkah", "Madinah"],
    hotel: { name: "Fairmont Makkah Clock Royal", stars: 5, walkMin: 3 },
    includes: { flights: true, visa: true, transfers: true, meals: "Half Board", train: true, guide: true, sim: true },
    highlights: ["5★ Clock Tower", "3 min to Haram", "Business Train", "Kids Programme"],
    journey: ["London", "Jeddah", "Makkah", "Madinah", "Return"],
    originalPrice: 3200, price: 2749, currency: "GBP",
    installments: { per: 917, months: 3 },
    availability: 4, rating: 4.9, reviews: 189,
    image: "https://images.unsplash.com/photo-1564769610726-29673f5e1e18?fm=jpg&q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p3",
    badge: "Ramadan", badgeColor: "#a855f7",
    title: "Ramadan Umrah — 14 Nights",
    desc: "Experience the holiest month in the heart of Makkah. Iftar buffet, Taraweeh, and Laylat al-Qadr nights.",
    duration: 14, cities: ["Makkah", "Madinah"],
    hotel: { name: "InterContinental Dar Al Tawhid", stars: 5, walkMin: 5 },
    includes: { flights: true, visa: true, transfers: true, meals: "Full Board", train: true, guide: true, sim: true },
    highlights: ["Ramadan Iftar", "5★ Haram View", "Last 10 Nights", "Quran Sessions"],
    journey: ["London", "Jeddah", "Makkah", "Madinah", "Return"],
    originalPrice: 4800, price: 3999, currency: "GBP",
    installments: { per: 1333, months: 3 },
    availability: 2, rating: 5.0, reviews: 97,
    image: "https://images.unsplash.com/photo-1579736851988-b459db8c2de7?fm=jpg&q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p4",
    badge: "VIP", badgeColor: G,
    title: "VIP Luxury Umrah — 7 Nights",
    desc: "Private transfers, butler service, and a Kaaba-view suite at the Raffles Makkah Palace.",
    duration: 7, cities: ["Makkah"],
    hotel: { name: "Raffles Makkah Palace", stars: 5, walkMin: 1 },
    includes: { flights: true, visa: true, transfers: true, meals: "Full Board", train: false, guide: true, sim: true },
    highlights: ["Kaaba View Suite", "Private Butler", "Rolls-Royce Transfer", "Business Class"],
    journey: ["London", "Jeddah", "Makkah", "Return"],
    originalPrice: 8500, price: 6999, currency: "GBP",
    installments: { per: 2333, months: 3 },
    availability: 3, rating: 4.9, reviews: 64,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?fm=jpg&q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "p5",
    badge: "Economy", badgeColor: "#22c55e",
    title: "Budget Umrah — 5 Nights",
    desc: "Everything you need for a blessed Umrah at the most accessible price. Shared transfers, 3★ hotel, economy flights.",
    duration: 5, cities: ["Makkah"],
    hotel: { name: "Al Shohada Hotel Makkah", stars: 3, walkMin: 14 },
    includes: { flights: true, visa: true, transfers: true, meals: "Room Only", train: false, guide: false, sim: false },
    highlights: ["Economy Price", "Flights Included", "Visa Included", "Group Transfers"],
    journey: ["London", "Jeddah", "Makkah", "Return"],
    originalPrice: 999, price: 849, currency: "GBP",
    installments: { per: 283, months: 3 },
    availability: 18, rating: 4.4, reviews: 527,
    image: "https://images.unsplash.com/photo-1580237072617-771c3ecc4a24?fm=jpg&q=80&w=800&auto=format&fit=crop",
  },
];

const BUILDER_STEPS = [
  { icon: Plane,      label: "Flights"   },
  { icon: Hotel,      label: "Hotels"    },
  { icon: Navigation, label: "Transfers" },
  { icon: Train,      label: "Train"     },
  { icon: Shield,     label: "Visa"      },
  { icon: Map,        label: "Tours"     },
  { icon: BookOpen,   label: "Review"    },
  { icon: CreditCard, label: "Book"      },
];

const BUILDER_DESCS = [
  "Select your departure city, airline preference, cabin class, and travel dates.",
  "Choose from curated 3★ to Palace hotels near the Haram in Makkah and Madinah.",
  "Pick your ground transport — airport transfers, private cars, or shared coaches.",
  "Add the Haramain High-Speed Railway between Makkah and Madinah.",
  "We handle your Saudi Umrah visa with guaranteed processing.",
  "Add Ziyarah tours of sacred sites in both holy cities.",
  "Review your complete package, inclusions, and total price.",
  "Secure your booking with a deposit and pay the balance later.",
];

/* ─── Filter helpers ─────────────────────────────────────────────── */

function FilterAccordion({ label, children, defaultOpen = true }: {
  label: string; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", paddingBottom: 16, marginBottom: 16 }}>
      <button type="button" onClick={() => setOpen(o => !o)}
        style={{ width: "100%", display: "flex", justifyContent: "space-between",
          alignItems: "center", background: "none", border: "none",
          cursor: "pointer", padding: "4px 0 10px", color: "#fff" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
          textTransform: "uppercase", color: "rgba(191,199,213,0.75)" }}>{label}</span>
        <ChevronDown style={{ width: 13, height: 13, color: "rgba(191,199,213,0.35)",
          transform: open ? "rotate(180deg)" : "none", transition: "transform 0.22s" }} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.20 }}
            style={{ overflow: "hidden" }}>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ChipGroup({ options, multi = false, defaultSel }: {
  options: string[]; multi?: boolean; defaultSel?: string[];
}) {
  const [sel, setSel] = useState<string[]>(defaultSel ?? [options[0]]);
  const toggle = (o: string) => setSel(prev =>
    multi ? (prev.includes(o) ? prev.filter(x => x !== o) : [...prev, o]) : [o]
  );
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {options.map(o => {
        const on = sel.includes(o);
        return (
          <button key={o} type="button" onClick={() => toggle(o)}
            style={{ padding: "4px 11px", borderRadius: 100, fontSize: 11, fontWeight: 600,
              cursor: "pointer", transition: "all 0.16s",
              background: on ? "rgba(212,175,55,0.16)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${on ? "rgba(212,175,55,0.50)" : "rgba(255,255,255,0.10)"}`,
              color: on ? GL : "rgba(191,199,213,0.50)" }}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

function BudgetSlider() {
  const [val, setVal] = useState(3000);
  const tiers = [
    { label: "Economy", threshold: 1200 },
    { label: "Comfort",  threshold: 2200 },
    { label: "Premium",  threshold: 3500 },
    { label: "Luxury",   threshold: 5500 },
    { label: "VIP",      threshold: 10000 },
  ];
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 11, color: "rgba(191,199,213,0.40)" }}>£500</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: GL }}>Up to £{val.toLocaleString()}</span>
        <span style={{ fontSize: 11, color: "rgba(191,199,213,0.40)" }}>£10k+</span>
      </div>
      <input type="range" min={500} max={10000} step={100} value={val}
        onChange={e => setVal(Number(e.target.value))}
        style={{ width: "100%", accentColor: G }} />
      <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
        {tiers.map(({ label, threshold }) => {
          const on = val >= threshold;
          return (
            <div key={label} style={{ flex: 1, textAlign: "center", padding: "4px 0",
              borderRadius: 6, fontSize: 9, fontWeight: 600,
              background: on ? "rgba(212,175,55,0.14)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${on ? "rgba(212,175,55,0.38)" : "rgba(255,255,255,0.07)"}`,
              color: on ? GL : "rgba(191,199,213,0.30)" }}>
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function IncludesToggle() {
  const items: { icon: typeof Plane; label: string }[] = [
    { icon: Plane, label: "Flights" }, { icon: Shield, label: "Visa" },
    { icon: Navigation, label: "Transfers" }, { icon: Train, label: "Train" },
    { icon: Map, label: "Ziyarah" }, { icon: Globe, label: "Guide" },
    { icon: Wifi, label: "SIM Card" }, { icon: Shield, label: "Insurance" },
  ];
  const [sel, setSel] = useState<string[]>(["Flights", "Visa", "Transfers"]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {items.map(({ icon: Icon, label }) => {
        const on = sel.includes(label);
        return (
          <button key={label} type="button"
            onClick={() => setSel(prev => on ? prev.filter(x => x !== label) : [...prev, label])}
            style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 10px",
              borderRadius: 9, cursor: "pointer",
              background: on ? "rgba(212,175,55,0.09)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${on ? "rgba(212,175,55,0.35)" : "rgba(255,255,255,0.07)"}`,
              transition: "all 0.16s" }}>
            <Icon style={{ width: 13, height: 13, color: on ? GL : "rgba(191,199,213,0.35)" }} />
            <span style={{ fontSize: 12, color: on ? "#fff" : "rgba(191,199,213,0.50)",
              flex: 1, textAlign: "left" }}>{label}</span>
            <div style={{ width: 15, height: 15, borderRadius: "50%", flexShrink: 0,
              background: on ? G : "rgba(255,255,255,0.06)",
              border: `1px solid ${on ? "transparent" : "rgba(255,255,255,0.14)"}`,
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              {on && <Check style={{ width: 8, height: 8, color: NAVY }} />}
            </div>
          </button>
        );
      })}
    </div>
  );
}

function FilterSidebar() {
  return (
    <div style={{ ...GLASS, borderRadius: 20, padding: "22px 18px",
      position: "sticky", top: 80, maxHeight: "calc(100vh - 100px)", overflowY: "auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#fff",
          display: "flex", alignItems: "center", gap: 8 }}>
          <SlidersHorizontal style={{ width: 15, height: 15, color: GL }} /> Filters
        </span>
        <button type="button" style={{ fontSize: 11, color: "rgba(212,175,55,0.75)",
          background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
          Reset All
        </button>
      </div>

      <FilterAccordion label="Destination">
        <ChipGroup options={["Makkah", "Madinah", "Umrah+", "Combined"]} multi defaultSel={["Combined"]} />
      </FilterAccordion>
      <FilterAccordion label="Departure Country">
        <ChipGroup options={["UK", "US", "Canada", "UAE", "Europe"]} />
      </FilterAccordion>
      <FilterAccordion label="Travel Dates">
        <ChipGroup options={["Flexible", "Ramadan", "School Hols", "Eid", "Weekend"]} multi />
      </FilterAccordion>
      <FilterAccordion label="Pilgrims" defaultOpen={false}>
        <ChipGroup options={["Solo", "Couple", "Family", "Group", "Senior"]} multi />
        <div style={{ marginTop: 8 }}>
          <ChipGroup options={["Wheelchair", "Medical Need"]} multi defaultSel={[]} />
        </div>
      </FilterAccordion>
      <FilterAccordion label="Budget">
        <BudgetSlider />
      </FilterAccordion>
      <FilterAccordion label="Hotel Category" defaultOpen={false}>
        <ChipGroup options={["3★", "4★", "5★", "Palace"]} multi defaultSel={["4★", "5★"]} />
        <div style={{ marginTop: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.14em",
            textTransform: "uppercase", color: "rgba(191,199,213,0.45)" }}>Walking Distance</span>
        </div>
        <ChipGroup options={["0–100m", "100–300m", "300–500m", "500m+"]} multi defaultSel={["0–100m", "100–300m"]} />
      </FilterAccordion>
      <FilterAccordion label="Meal Plan" defaultOpen={false}>
        <ChipGroup options={["Room Only", "Breakfast", "Half Board", "Full Board"]} />
      </FilterAccordion>
      <FilterAccordion label="Airlines" defaultOpen={false}>
        <ChipGroup options={["Saudia", "Flynas", "Qatar", "Emirates", "Any"]} multi defaultSel={["Any"]} />
      </FilterAccordion>
      <FilterAccordion label="Include" defaultOpen={false}>
        <IncludesToggle />
      </FilterAccordion>
      <FilterAccordion label="Sort By" defaultOpen={false}>
        <ChipGroup options={["AI Recommended", "Most Popular", "Closest Haram", "Lowest Price", "Luxury", "Highest Rated"]} />
      </FilterAccordion>

      <motion.button type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
        style={{ width: "100%", padding: "13px 0", borderRadius: 12, cursor: "pointer",
          background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
          border: "none", color: NAVY, fontWeight: 800, fontSize: 13, marginTop: 8 }}>
        Apply Filters
      </motion.button>
    </div>
  );
}

/* ─── AI Recommendation Strip ────────────────────────────────────── */

function AIRecommendationStrip() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48 }}
      style={{ borderRadius: 18, padding: "18px 22px", marginBottom: 22,
        background: "linear-gradient(100deg, rgba(168,85,247,0.12) 0%, rgba(212,175,55,0.10) 100%)",
        border: "1px solid rgba(168,85,247,0.28)",
        display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 44, height: 44, borderRadius: 13, flexShrink: 0,
        background: "rgba(168,85,247,0.16)", border: "1px solid rgba(168,85,247,0.38)",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Sparkles style={{ width: 20, height: 20, color: "#c084fc" }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "#c084fc", marginBottom: 4 }}>
          ✨ AI Recommendation
        </div>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.88)", lineHeight: 1.55 }}>
          Based on your <span style={{ color: GL, fontWeight: 700 }}>nationality</span>,{" "}
          <span style={{ color: GL, fontWeight: 700 }}>budget</span>,{" "}
          <span style={{ color: GL, fontWeight: 700 }}>family size</span>, and{" "}
          <span style={{ color: GL, fontWeight: 700 }}>travel dates</span>, we found{" "}
          <span style={{ color: "#fff", fontWeight: 800 }}>6 packages</span> perfect for you.
        </p>
      </div>
      <motion.button type="button" whileHover={{ scale: 1.04 }}
        style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 7,
          padding: "9px 18px", borderRadius: 100, cursor: "pointer",
          background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.42)",
          color: "#c084fc", fontSize: 12, fontWeight: 700 }}>
        <Zap style={{ width: 13, height: 13 }} />
        View Recommendations
      </motion.button>
    </motion.div>
  );
}

/* ─── Sort bar ───────────────────────────────────────────────────── */

function SortBar({ count }: { count: number }) {
  const [sort, setSort] = useState("AI Recommended");
  const [view, setView] = useState<"list" | "map">("list");
  const sorts = ["AI Recommended", "Most Popular", "Closest Haram", "Lowest Price", "Highest Rated"];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
      <span style={{ fontSize: 12, color: "rgba(191,199,213,0.55)", flexShrink: 0 }}>
        <span style={{ color: "#fff", fontWeight: 700 }}>{count}</span> packages found
      </span>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {sorts.map(s => (
          <button key={s} type="button" onClick={() => setSort(s)}
            style={{ padding: "5px 11px", borderRadius: 100, fontSize: 10.5, fontWeight: 600,
              cursor: "pointer", transition: "all 0.16s",
              background: sort === s ? "rgba(212,175,55,0.16)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${sort === s ? "rgba(212,175,55,0.48)" : "rgba(255,255,255,0.08)"}`,
              color: sort === s ? GL : "rgba(191,199,213,0.45)" }}>
            {s === "AI Recommended" && sort === s ? "✨ " : ""}{s}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", borderRadius: 10, overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.10)" }}>
        {(["list", "map"] as const).map(v => (
          <button key={v} type="button" onClick={() => setView(v)}
            style={{ padding: "6px 14px", cursor: "pointer", fontSize: 11, fontWeight: 700,
              background: view === v ? "rgba(212,175,55,0.16)" : "rgba(255,255,255,0.03)",
              border: "none",
              color: view === v ? GL : "rgba(191,199,213,0.45)" }}>
            {v === "list" ? "⊟ List" : "⊞ Map"}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Journey timeline inside card ──────────────────────────────── */

function MiniTimeline({ stops }: { stops: string[] }) {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {stops.map((stop, i) => (
        <div key={stop} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%",
              background: i === 0 || i === stops.length - 1 ? G : "rgba(212,175,55,0.45)",
              border: "1.5px solid rgba(212,175,55,0.55)" }} />
            <span style={{ fontSize: 9, color: "rgba(191,199,213,0.60)",
              marginTop: 3, whiteSpace: "nowrap" }}>{stop}</span>
          </div>
          {i < stops.length - 1 && (
            <div style={{ width: 16, height: 1, background: "rgba(212,175,55,0.30)",
              margin: "0 3px", marginBottom: 12 }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Package Card ───────────────────────────────────────────────── */

function PackageCard({ pkg, isCompared, onCompare }: {
  pkg: typeof pkgData[0]; isCompared: boolean; onCompare: (id: string) => void;
}) {
  const [saved, setSaved] = useState(false);
  const discount = Math.round((1 - pkg.price / pkg.originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: "flex", borderRadius: 22, overflow: "hidden",
        background: "rgba(17,24,39,0.72)",
        border: isCompared ? `2px solid ${G}` : "1px solid rgba(255,255,255,0.08)",
        boxShadow: isCompared ? `0 0 36px rgba(212,175,55,0.22)` : "0 8px 36px rgba(0,0,0,0.32)",
        backdropFilter: "blur(16px)", marginBottom: 18,
        transition: "box-shadow 0.22s, border-color 0.22s" }}>

      {/* LEFT — image */}
      <div style={{ position: "relative", width: 270, flexShrink: 0, overflow: "hidden" }}>
        <img src={pkg.image} alt={pkg.title}
          style={{ width: "100%", height: "100%", objectFit: "cover",
            filter: "brightness(0.72) saturate(0.88)" }} />
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(90deg, transparent 60%, rgba(17,24,39,0.70) 100%)" }} />
        {/* Badge */}
        <div style={{ position: "absolute", top: 14, left: 14, padding: "3px 11px",
          borderRadius: 100, fontSize: 10, fontWeight: 800,
          background: pkg.badgeColor === G ? "rgba(212,175,55,0.90)" : `${pkg.badgeColor}26`,
          border: `1px solid ${pkg.badgeColor}66`,
          color: pkg.badgeColor === G ? NAVY : pkg.badgeColor }}>
          {pkg.badge}
        </div>
        {/* Save */}
        <button type="button" onClick={() => setSaved(s => !s)}
          style={{ position: "absolute", top: 12, right: 12, width: 28, height: 28,
            borderRadius: "50%", cursor: "pointer",
            background: "rgba(17,24,39,0.70)", backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.14)",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Heart style={{ width: 13, height: 13,
            fill: saved ? "#ef4444" : "none",
            color: saved ? "#ef4444" : "rgba(255,255,255,0.55)" }} />
        </button>
        {/* Duration */}
        <div style={{ position: "absolute", bottom: 12, left: 12, padding: "4px 11px",
          borderRadius: 100, fontSize: 10.5, fontWeight: 700,
          background: "rgba(7,13,24,0.82)", backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.12)", color: "#fff",
          display: "flex", alignItems: "center", gap: 5 }}>
          <Clock style={{ width: 11, height: 11, color: GL }} />
          {pkg.duration} Nights
        </div>
      </div>

      {/* CENTER — info */}
      <div style={{ flex: 1, padding: "18px 20px", display: "flex",
        flexDirection: "column", gap: 9, overflow: "hidden" }}>
        {/* Title */}
        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17,
            color: "#fff", fontWeight: 600, marginBottom: 4 }}>{pkg.title}</h3>
          <p style={{ fontSize: 12, color: "rgba(191,199,213,0.58)", lineHeight: 1.55 }}>{pkg.desc}</p>
        </div>

        {/* Hotel */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 2 }}>
            {[...Array(pkg.hotel.stars)].map((_, i) => (
              <Star key={i} style={{ width: 10, height: 10, fill: GL, color: GL }} />
            ))}
          </div>
          <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.80)", fontWeight: 600 }}>
            {pkg.hotel.name}
          </span>
          <span style={{ fontSize: 10.5, color: "rgba(191,199,213,0.48)",
            display: "flex", alignItems: "center", gap: 3 }}>
            <MapPin style={{ width: 10, height: 10, color: GL }} />
            {pkg.hotel.walkMin} min to Haram
          </span>
        </div>

        {/* Includes chips */}
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
          {[
            { on: pkg.includes.flights,   icon: Plane,      label: "Flights"   },
            { on: pkg.includes.visa,      icon: Shield,     label: "Visa"      },
            { on: pkg.includes.transfers, icon: Navigation, label: "Transfers" },
            { on: pkg.includes.train,     icon: Train,      label: "Train"     },
            { on: pkg.includes.guide,     icon: Globe,      label: "Guide"     },
            { on: pkg.includes.sim,       icon: Wifi,       label: "SIM"       },
          ].map(({ on, icon: Icon, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 3,
              padding: "2px 9px", borderRadius: 100, fontSize: 10, fontWeight: 600,
              background: on ? "rgba(34,197,94,0.09)" : "rgba(255,255,255,0.03)",
              border: `1px solid ${on ? "rgba(34,197,94,0.30)" : "rgba(255,255,255,0.07)"}`,
              color: on ? "#4ade80" : "rgba(191,199,213,0.28)",
              textDecoration: on ? "none" : "line-through" }}>
              <Icon style={{ width: 10, height: 10 }} /> {label}
            </div>
          ))}
          <div style={{ padding: "2px 9px", borderRadius: 100, fontSize: 10, fontWeight: 600,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            color: "rgba(191,199,213,0.50)" }}>{pkg.includes.meals}</div>
        </div>

        {/* Journey timeline */}
        <MiniTimeline stops={pkg.journey} />

        {/* Highlights */}
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
          {pkg.highlights.map(h => (
            <span key={h} style={{ fontSize: 10, padding: "2px 9px", borderRadius: 100,
              background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.20)",
              color: "rgba(243,201,105,0.78)" }}>✦ {h}</span>
          ))}
        </div>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} style={{ width: 10, height: 10,
                fill: i < Math.round(pkg.rating) ? GL : "rgba(191,199,213,0.18)",
                color: i < Math.round(pkg.rating) ? GL : "rgba(191,199,213,0.18)" }} />
            ))}
            <span style={{ fontSize: 11.5, fontWeight: 700, color: "#fff", marginLeft: 3 }}>{pkg.rating}</span>
          </div>
          <span style={{ fontSize: 10.5, color: "rgba(191,199,213,0.40)" }}>
            {pkg.reviews.toLocaleString()} reviews
          </span>
        </div>
      </div>

      {/* RIGHT — price + CTAs */}
      <div style={{ width: 176, flexShrink: 0, padding: "18px 16px",
        borderLeft: "1px solid rgba(255,255,255,0.07)",
        display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          {discount > 0 && (
            <div style={{ padding: "2px 8px", borderRadius: 6, fontSize: 9.5, fontWeight: 700,
              background: "rgba(239,68,68,0.14)", border: "1px solid rgba(239,68,68,0.32)",
              color: "#f87171", display: "inline-block", marginBottom: 7 }}>
              −{discount}% OFF
            </div>
          )}
          <div style={{ fontSize: 11.5, color: "rgba(191,199,213,0.38)",
            textDecoration: "line-through", marginBottom: 2 }}>
            {pkg.currency} {pkg.originalPrice.toLocaleString()}
          </div>
          <div style={{ fontFamily: "'Playfair Display', serif",
            fontSize: 26, fontWeight: 700, color: "#fff", lineHeight: 1 }}>
            {pkg.currency} {pkg.price.toLocaleString()}
          </div>
          <div style={{ fontSize: 10, color: "rgba(191,199,213,0.40)", marginTop: 2 }}>per person</div>
          <div style={{ fontSize: 10.5, color: GL, marginTop: 7 }}>
            or {pkg.currency} {pkg.installments.per.toLocaleString()}/mo × {pkg.installments.months}
          </div>
          {pkg.availability <= 5 && (
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 10,
              padding: "4px 9px", borderRadius: 8,
              background: "rgba(239,68,68,0.10)", border: "1px solid rgba(239,68,68,0.28)" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444" }}>
                <motion.div style={{ width: "100%", height: "100%", borderRadius: "50%",
                  background: "#ef4444", opacity: 0.4 }}
                  animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity }} />
              </div>
              <span style={{ fontSize: 10, color: "#f87171", fontWeight: 700 }}>
                Only {pkg.availability} left
              </span>
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <motion.button type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            style={{ width: "100%", padding: "11px 0", borderRadius: 12, cursor: "pointer",
              background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
              border: "none", color: NAVY, fontWeight: 800, fontSize: 13,
              boxShadow: "0 0 18px rgba(212,175,55,0.28)" }}>
            Book Now
          </motion.button>
          <button type="button" onClick={() => onCompare(pkg.id)}
            style={{ width: "100%", padding: "8px 0", borderRadius: 10, cursor: "pointer",
              background: isCompared ? "rgba(212,175,55,0.10)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${isCompared ? "rgba(212,175,55,0.42)" : "rgba(255,255,255,0.09)"}`,
              color: isCompared ? GL : "rgba(191,199,213,0.55)", fontSize: 11, fontWeight: 600 }}>
            {isCompared ? "✓ Comparing" : "⊞ Compare"}
          </button>
          <button type="button"
            style={{ width: "100%", padding: "8px 0", borderRadius: 10, cursor: "pointer",
              background: "rgba(34,197,94,0.09)", border: "1px solid rgba(34,197,94,0.28)",
              color: "#4ade80", fontSize: 11, fontWeight: 600,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
            <MessageCircle style={{ width: 12, height: 12 }} />
            WhatsApp
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Compare Bar ────────────────────────────────────────────────── */

function CompareBar({ ids, onRemove, onClear }: {
  ids: string[]; onRemove: (id: string) => void; onClear: () => void;
}) {
  const selected = pkgData.filter(p => ids.includes(p.id));
  return (
    <motion.div initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }}
      style={{ position: "fixed", bottom: 64, left: 0, right: 0, zIndex: 100,
        background: "rgba(7,13,24,0.96)", backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(212,175,55,0.28)", padding: "10px 48px",
        display: "flex", alignItems: "center", gap: 14 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: GL, flexShrink: 0 }}>
        Comparing {ids.length}/4
      </span>
      <div style={{ display: "flex", gap: 8, flex: 1 }}>
        {selected.map(p => (
          <div key={p.id} style={{ padding: "5px 12px", borderRadius: 100,
            background: "rgba(212,175,55,0.11)", border: "1px solid rgba(212,175,55,0.32)",
            display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ fontSize: 11, color: "#fff" }}>{p.title.split("—")[0].trim()}</span>
            <button type="button" onClick={() => onRemove(p.id)}
              style={{ background: "none", border: "none", cursor: "pointer",
                color: "rgba(191,199,213,0.45)", padding: 0, lineHeight: 1 }}>
              <X style={{ width: 11, height: 11 }} />
            </button>
          </div>
        ))}
        {[...Array(Math.max(0, 4 - ids.length))].map((_, i) => (
          <div key={i} style={{ padding: "5px 14px", borderRadius: 100,
            background: "rgba(255,255,255,0.03)", border: "1px dashed rgba(255,255,255,0.13)" }}>
            <span style={{ fontSize: 11, color: "rgba(191,199,213,0.22)" }}>+ Add</span>
          </div>
        ))}
      </div>
      {ids.length >= 2 && (
        <motion.button type="button" whileHover={{ scale: 1.04 }}
          style={{ padding: "9px 22px", borderRadius: 100, cursor: "pointer",
            background: `linear-gradient(135deg, ${G}, #b8962e)`,
            border: "none", color: NAVY, fontWeight: 800, fontSize: 12 }}>
          Compare Side-by-Side
        </motion.button>
      )}
      <button type="button" onClick={onClear}
        style={{ background: "none", border: "none", cursor: "pointer",
          color: "rgba(191,199,213,0.40)", fontSize: 12 }}>Clear</button>
    </motion.div>
  );
}

/* ─── Package Builder ────────────────────────────────────────────── */

function PackageBuilder() {
  const [step, setStep] = useState(0);

  return (
    <div style={{ ...GLASS, borderRadius: 28, padding: "40px 44px", marginTop: 56 }}>
      <div style={{ textAlign: "center", marginBottom: 42 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8,
          padding: "5px 16px", borderRadius: 100, marginBottom: 14,
          background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.32)" }}>
          <span style={{ fontSize: 14 }}>⭐⭐⭐⭐⭐</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: GL,
            letterSpacing: "0.18em", textTransform: "uppercase" }}>UGOUmrah Exclusive</span>
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(26px,2.8vw,40px)", color: "#fff", fontWeight: 500, marginBottom: 10 }}>
          Build Your Own Umrah Package
        </h2>
        <p style={{ fontSize: 13.5, color: "rgba(191,199,213,0.58)", maxWidth: 500,
          margin: "0 auto", lineHeight: 1.65 }}>
          No two pilgrimages are the same. Design your ideal journey — flights, hotels, transfers, and extras — and we'll put it all together.
        </p>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 36, overflowX: "auto" }}>
        {BUILDER_STEPS.map(({ icon: Icon, label }, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <div key={label} style={{ display: "flex", alignItems: "center",
              flex: i < BUILDER_STEPS.length - 1 ? 1 : 0 }}>
              <button type="button" onClick={() => setStep(i)}
                style={{ display: "flex", flexDirection: "column", alignItems: "center",
                  gap: 7, cursor: "pointer", background: "none", border: "none", flexShrink: 0 }}>
                <div style={{ width: 50, height: 50, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: done ? "rgba(212,175,55,0.20)" : active ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.04)",
                  border: done ? `2px solid ${G}` : active ? `2px solid rgba(212,175,55,0.55)` : "1px solid rgba(255,255,255,0.12)",
                  boxShadow: active ? `0 0 22px rgba(212,175,55,0.32)` : "none",
                  transition: "all 0.24s", position: "relative" }}>
                  {done
                    ? <Check style={{ width: 19, height: 19, color: GL }} />
                    : <Icon style={{ width: 19, height: 19,
                        color: active ? GL : "rgba(191,199,213,0.30)" }} />
                  }
                  {active && (
                    <motion.div style={{ position: "absolute", inset: -6, borderRadius: "50%",
                      border: "1.5px solid rgba(212,175,55,0.42)" }}
                      animate={{ scale: [1, 1.38], opacity: [0.7, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }} />
                  )}
                </div>
                <span style={{ fontSize: 10.5, fontWeight: active ? 700 : 500,
                  whiteSpace: "nowrap",
                  color: done ? GL : active ? "#fff" : "rgba(191,199,213,0.35)" }}>
                  {label}
                </span>
              </button>
              {i < BUILDER_STEPS.length - 1 && (
                <div style={{ flex: 1, height: 2, margin: "0 3px", marginBottom: 20,
                  background: i < step ? `linear-gradient(90deg,${G},rgba(212,175,55,0.35))` : "rgba(255,255,255,0.08)",
                  borderRadius: 1 }} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div key={step}
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
          style={{ borderRadius: 18, padding: "30px 32px", minHeight: 180,
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 12 }}>
          {(() => {
            const { icon: Icon, label } = BUILDER_STEPS[step];
            return (
              <>
                <div style={{ width: 52, height: 52, borderRadius: 15,
                  background: "rgba(212,175,55,0.11)", border: "1px solid rgba(212,175,55,0.28)",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon style={{ width: 24, height: 24, color: GL }} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 6 }}>
                    Step {step + 1}: {label}
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(191,199,213,0.52)",
                    maxWidth: 400, lineHeight: 1.65 }}>
                    {BUILDER_DESCS[step]}
                  </p>
                </div>
              </>
            );
          })()}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between",
        alignItems: "center", marginTop: 22 }}>
        <button type="button" onClick={() => setStep(s => Math.max(0, s - 1))}
          disabled={step === 0}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "10px 20px",
            borderRadius: 12, cursor: step === 0 ? "default" : "pointer",
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)",
            color: step === 0 ? "rgba(191,199,213,0.22)" : "rgba(191,199,213,0.65)",
            fontSize: 12, fontWeight: 600 }}>
          <ChevronLeft style={{ width: 15, height: 15 }} /> Previous
        </button>

        <div style={{ display: "flex", gap: 5 }}>
          {BUILDER_STEPS.map((_, i) => (
            <div key={i} onClick={() => setStep(i)}
              style={{ height: 7, borderRadius: 4, cursor: "pointer",
                width: i === step ? 22 : 7,
                background: i === step ? G : i < step ? "rgba(212,175,55,0.42)" : "rgba(255,255,255,0.12)",
                transition: "all 0.22s" }} />
          ))}
        </div>

        {step < BUILDER_STEPS.length - 1 ? (
          <motion.button type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            onClick={() => setStep(s => s + 1)}
            style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 22px",
              borderRadius: 12, cursor: "pointer",
              background: `linear-gradient(135deg, ${G}, #b8962e)`,
              border: "none", color: NAVY, fontWeight: 800, fontSize: 13 }}>
            Continue <ChevronRight style={{ width: 15, height: 15 }} />
          </motion.button>
        ) : (
          <motion.button type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 26px",
              borderRadius: 12, cursor: "pointer",
              background: `linear-gradient(135deg, ${G}, #b8962e)`,
              border: "none", color: NAVY, fontWeight: 800, fontSize: 13,
              boxShadow: "0 0 26px rgba(212,175,55,0.38)" }}>
            <Check style={{ width: 15, height: 15 }} /> Complete Booking
          </motion.button>
        )}
      </div>
    </div>
  );
}

/* ─── Sticky Bar ─────────────────────────────────────────────────── */

function StickyBar() {
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 99,
      background: "rgba(7,13,24,0.97)", backdropFilter: "blur(20px)",
      borderTop: "1px solid rgba(255,255,255,0.08)",
      padding: "11px 48px", display: "flex", alignItems: "center", gap: 16 }}>
      <div>
        <div style={{ fontSize: 9.5, color: "rgba(191,199,213,0.38)", letterSpacing: "0.12em",
          textTransform: "uppercase" }}>Packages from</div>
        <div style={{ fontFamily: "'Playfair Display', serif",
          fontSize: 20, fontWeight: 700, color: "#fff" }}>
          £849 <span style={{ fontSize: 11, color: "rgba(191,199,213,0.45)",
            fontFamily: "'Inter',sans-serif", fontWeight: 400 }}>per person</span>
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <motion.button type="button" whileHover={{ scale: 1.03 }}
        style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
          borderRadius: 11, cursor: "pointer",
          background: "rgba(34,197,94,0.11)", border: "1px solid rgba(34,197,94,0.32)",
          color: "#4ade80", fontSize: 12, fontWeight: 700 }}>
        <MessageCircle style={{ width: 14, height: 14 }} /> WhatsApp
      </motion.button>
      <motion.button type="button" whileHover={{ scale: 1.03 }}
        style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 18px",
          borderRadius: 11, cursor: "pointer",
          background: "rgba(96,165,250,0.11)", border: "1px solid rgba(96,165,250,0.32)",
          color: "#60a5fa", fontSize: 12, fontWeight: 700 }}>
        <GitCompare style={{ width: 14, height: 14 }} /> Compare
      </motion.button>
      <motion.button type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
        style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 26px",
          borderRadius: 12, cursor: "pointer",
          background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
          border: "none", color: NAVY, fontWeight: 800, fontSize: 14,
          boxShadow: "0 0 22px rgba(212,175,55,0.32)" }}>
        <Plane style={{ width: 15, height: 15 }} /> Book Now
      </motion.button>
    </div>
  );
}

/* ─── Hero search bar ────────────────────────────────────────────── */

function HeroSearch() {
  return (
    <div style={{ ...GLASS, borderRadius: 18, padding: "5px 5px 5px 0",
      border: "1px solid rgba(255,255,255,0.12)",
      display: "flex", alignItems: "center", flexWrap: "wrap" }}>
      {[
        { icon: MapPin,   label: "Destination",   placeholder: "Makkah · Madinah" },
        { icon: Calendar, label: "Travel Dates",   placeholder: "Select dates"     },
        { icon: Users,    label: "Pilgrims",       placeholder: "2 Adults"         },
        { icon: Star,     label: "Hotel Grade",    placeholder: "4★ · 5★ · Palace" },
      ].map(({ icon: Icon, label, placeholder }, i) => (
        <div key={label} style={{ flex: "1 1 130px", padding: "10px 14px",
          borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
          <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.14em",
            color: "rgba(212,175,55,0.72)", textTransform: "uppercase", marginBottom: 3 }}>
            {label}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <Icon style={{ width: 12, height: 12, color: "rgba(191,199,213,0.40)", flexShrink: 0 }} />
            <input type="text" placeholder={placeholder}
              style={{ background: "none", border: "none", outline: "none",
                color: "#fff", fontSize: 12.5, width: "100%",
                fontFamily: "'Inter', sans-serif" }} />
          </div>
        </div>
      ))}
      <motion.button type="button" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
        style={{ flexShrink: 0, padding: "13px 26px", borderRadius: 13, cursor: "pointer",
          background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
          border: "none", color: NAVY, fontWeight: 800, fontSize: 14,
          display: "flex", alignItems: "center", gap: 7,
          boxShadow: "0 0 26px rgba(212,175,55,0.38)", margin: "4px" }}>
        <Search style={{ width: 16, height: 16 }} /> Search
      </motion.button>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────── */

export default function Packages() {
  const [compared, setCompared] = useState<string[]>([]);

  const toggleCompare = (id: string) =>
    setCompared(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : prev.length < 4 ? [...prev, id] : prev
    );

  return (
    <div style={{ background: NAVY, minHeight: "100vh", color: "#fff", paddingBottom: 100 }}>

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", height: "86vh", minHeight: 560,
        overflow: "hidden", display: "flex", alignItems: "center" }}>
        <img
          src="https://images.unsplash.com/photo-1547719032-9cd0e5f20bc2?fm=jpg&q=80&w=1920&auto=format&fit=crop"
          alt="Masjid al-Haram"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", filter: "brightness(0.38) saturate(0.78)" }} />
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(160deg, rgba(8,19,31,0.92) 0%, rgba(8,19,31,0.48) 55%, rgba(8,19,31,0.14) 100%)" }} />
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(0deg, rgba(8,19,31,0.95) 0%, transparent 40%)" }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto",
          padding: "0 48px", width: "100%" }}>
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.28em",
              color: "rgba(212,175,55,0.85)", textTransform: "uppercase" }}>
              Umrah Packages
            </span>
            <h1 style={{ fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(38px,5vw,76px)", color: "#fff", fontWeight: 500,
              lineHeight: 0.95, margin: "14px 0 18px", maxWidth: 640 }}>
              Your Sacred Journey,<br />
              <span style={{ color: G }}>Perfectly Crafted</span>
            </h1>
            <p style={{ fontSize: "clamp(13px,1.3vw,16px)", color: "rgba(191,199,213,0.75)",
              lineHeight: 1.65, maxWidth: 480, marginBottom: 28 }}>
              Hundreds of all-inclusive Umrah packages — or build your own with our exclusive Journey Builder.
            </p>

            {/* Quick filter chips */}
            <div style={{ display: "flex", gap: 7, marginBottom: 26, flexWrap: "wrap" }}>
              {["All Packages", "Family", "Ramadan", "Luxury", "Budget", "VIP"].map((tag, i) => (
                <motion.button key={tag} type="button"
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28 + i * 0.05 }}
                  style={{ padding: "6px 15px", borderRadius: 100, fontSize: 11.5, fontWeight: 600,
                    cursor: "pointer",
                    background: i === 0 ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.06)",
                    border: `1px solid ${i === 0 ? "rgba(212,175,55,0.48)" : "rgba(255,255,255,0.11)"}`,
                    color: i === 0 ? GL : "rgba(255,255,255,0.78)",
                    backdropFilter: "blur(12px)" }}>
                  {tag}
                </motion.button>
              ))}
              <motion.button type="button"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.60 }}
                style={{ padding: "6px 15px", borderRadius: 100, fontSize: 11.5, fontWeight: 700,
                  cursor: "pointer",
                  background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.42)",
                  color: "#c084fc", backdropFilter: "blur(12px)",
                  display: "flex", alignItems: "center", gap: 5 }}>
                <Sparkles style={{ width: 12, height: 12 }} />
                AI Build My Journey
              </motion.button>
            </div>

            <HeroSearch />

            {/* Live info badges */}
            <div style={{ display: "flex", gap: 9, marginTop: 18, flexWrap: "wrap" }}>
              {[
                { text: "Prayer Times Live",  dot: "#22c55e" },
                { text: "32°C Makkah",         dot: G         },
                { text: "1 SAR = 0.21 GBP",    dot: "#60a5fa" },
              ].map(({ text, dot }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 6,
                  padding: "5px 13px", borderRadius: 100,
                  background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.10)" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: dot, position: "relative" }}>
                    <motion.div style={{ position: "absolute", inset: 0, borderRadius: "50%",
                      background: dot, opacity: 0.45 }}
                      animate={{ scale: [1, 2.2], opacity: [0.55, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.78)" }}>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ MAIN CONTENT ══ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 48px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "262px 1fr", gap: 26, alignItems: "start" }}>

          {/* Sidebar filters */}
          <FilterSidebar />

          {/* Listings */}
          <div>
            <AIRecommendationStrip />
            <SortBar count={pkgData.length} />

            {pkgData.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg}
                isCompared={compared.includes(pkg.id)}
                onCompare={toggleCompare} />
            ))}

            <PackageBuilder />
          </div>
        </div>
      </section>

      {/* Compare bar */}
      <AnimatePresence>
        {compared.length > 0 && (
          <CompareBar ids={compared}
            onRemove={id => setCompared(prev => prev.filter(x => x !== id))}
            onClear={() => setCompared([])} />
        )}
      </AnimatePresence>

      <StickyBar />
    </div>
  );
}
