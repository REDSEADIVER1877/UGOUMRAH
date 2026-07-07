import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  Plane, MapPin, Calendar, Clock, Users, Car, Star,
  Wifi, Wind, Check, ChevronRight, Shield, Phone, MessageCircle,
  Zap, Baby, Briefcase, Smartphone, Globe,
  AlertCircle, Route, Timer, Hotel, Train,
  Navigation, CreditCard, Headphones, Package,
  ArrowRight, Building2, Luggage,
} from "lucide-react";

/* ─── Data ──────────────────────────────────────────────────────── */

const PICKUP_TYPES = [
  { id: "airport",  label: "Airport",   Icon: Plane     },
  { id: "hotel",    label: "Hotel",     Icon: Hotel     },
  { id: "station",  label: "Station",   Icon: Train     },
  { id: "landmark", label: "Landmark",  Icon: MapPin    },
  { id: "custom",   label: "Custom",    Icon: Navigation },
];

const vehicles = [
  {
    id: "sprinter-vip",
    tabLabel: "Mercedes Sprinter VIP",
    name: "MERCEDES SPRINTER VIP",
    tagline: "Seamless Travel, Every Mile",
    desc: "From the moment you land to every sacred destination — we handle all movement so you focus on your journey.",
    badge: "VIP",
    pax: 9, bags: 9,
    price: 1500, currency: "SAR", unit: "/day",
    features: ["High Ceiling", "Reclining Seats", "Storage Compartments", "VIP Interior"],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?fm=jpg&q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "sprinter",
    tabLabel: "Mercedes Sprinter",
    name: "MERCEDES SPRINTER",
    tagline: "Reliable Comfort, Every Journey",
    desc: "Spacious and well-equipped, the Sprinter keeps your group together in air-conditioned comfort across every route.",
    badge: null,
    pax: 14, bags: 12,
    price: 1200, currency: "SAR", unit: "/day",
    features: ["Climate Control", "USB Charging", "Storage Racks", "Tinted Glass"],
    image: "https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?fm=jpg&q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "hiace",
    tabLabel: "Toyota Hiace",
    name: "TOYOTA HIACE",
    tagline: "Trusted by Pilgrims for Decades",
    desc: "The iconic Hiace — dependable, roomy, and built for the roads between Jeddah, Makkah and Madinah.",
    badge: "Group",
    pax: 12, bags: 12,
    price: 950, currency: "SAR", unit: "/day",
    features: ["Full A/C", "Water Cooler", "USB Ports", "Roof Rack"],
    image: "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?fm=jpg&q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "coaster",
    tabLabel: "Coaster Bus",
    name: "COASTER BUS",
    tagline: "Your Group, One Journey",
    desc: "The 22-seater Coaster combines coach comfort with agility, ideal for larger pilgrim groups moving between holy sites.",
    badge: null,
    pax: 22, bags: 20,
    price: 1800, currency: "SAR", unit: "/day",
    features: ["Reclining Seats", "Overhead Storage", "PA System", "A/C"],
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?fm=jpg&q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "yukon",
    tabLabel: "GMC Yukon XL",
    name: "GMC YUKON XL",
    tagline: "Power Meets Premium Comfort",
    desc: "The Yukon XL's commanding presence and cavernous interior make it the first choice for executive-level pilgrim transfers.",
    badge: "Executive",
    pax: 7, bags: 7,
    price: 1350, currency: "SAR", unit: "/day",
    features: ["Captain Chairs", "Rear A/C", "Wi-Fi Hotspot", "Privacy Glass"],
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?fm=jpg&q=80&w=1920&auto=format&fit=crop",
  },
  {
    id: "landcruiser",
    tabLabel: "Toyota Land Cruiser",
    name: "TOYOTA LAND CRUISER",
    tagline: "The Icon of the Holy Roads",
    desc: "Legendary reliability and luxury, the Land Cruiser has carried pilgrims across the Kingdom for generations.",
    badge: "Premium",
    pax: 7, bags: 6,
    price: 1100, currency: "SAR", unit: "/day",
    features: ["Leather Interior", "4WD", "Panoramic Roof", "Cooler Box"],
    image: "https://images.unsplash.com/photo-1562534033-8e7af25ccf9f?fm=jpg&q=80&w=1920&auto=format&fit=crop",
  },
];

const timelineSteps = [
  { Icon: Plane,       label: "Flight Lands",         sub: "JED T1 / T2",       done: true  },
  { Icon: Car,         label: "Driver Assigned",       sub: "Instant notification", done: true  },
  { Icon: Users,       label: "Meet & Greet",          sub: "Arrivals hall",     done: true  },
  { Icon: Package,     label: "Luggage Assistance",    sub: "Trolley provided",  done: false },
  { Icon: Route,       label: "Transfer",              sub: "92 km · 1h 20m",   done: false },
  { Icon: Hotel,       label: "Hotel Arrival",         sub: "Makkah Grand",      done: false },
  { Icon: Check,       label: "Journey Complete",      sub: "Check-in ready",    done: false },
];

const addons = [
  { id: "sim",      label: "SIM Card",         sub: "5GB data",    icon: Smartphone, price: 12  },
  { id: "esim",     label: "eSIM",             sub: "Instant activation", icon: Zap, price: 8   },
  { id: "zamzam",   label: "Zamzam Water",     sub: "5L bottle",   icon: Globe,      price: 6   },
  { id: "chair",    label: "Wheelchair",       sub: "Foldable",    icon: AlertCircle, price: 0  },
  { id: "porter",   label: "Porter Service",   sub: "Full assist", icon: Luggage,    price: 15  },
  { id: "seat",     label: "Child Seat",       sub: "Up to 18kg",  icon: Baby,       price: 10  },
  { id: "guide",    label: "Private Guide",    sub: "Licensed",    icon: Navigation, price: 45  },
  { id: "tour",     label: "Ziyarah Tour",     sub: "3h sacred sites",icon: MapPin,  price: 65  },
  { id: "lounge",   label: "VIP Lounge",       sub: "Priority access",icon: Star,    price: 35  },
  { id: "fast",     label: "Fast Track",       sub: "Airport immigration", icon: Timer, price: 20 },
];

const serviceBadges = [
  { Icon: Shield,      label: "Licensed by Saudi Authorities" },
  { Icon: Plane,       label: "Live Flight Tracking"          },
  { Icon: Navigation,  label: "GPS Route Monitoring"          },
  { Icon: Globe,       label: "Multilingual Drivers"          },
  { Icon: CreditCard,  label: "Secure Payments"               },
  { Icon: Headphones,  label: "24/7 Support"                  },
  { Icon: Check,       label: "Free Cancellation"             },
  { Icon: Building2,   label: "Meet & Greet Included"         },
];

/* ─── tiny helpers ───────────────────────────────────────────────── */

const G  = "#D4AF37";
const GL = "#F3C969";
const GLASS = {
  background: "rgba(17,24,39,0.65)",
  backdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.08)",
} as const;

/* ─── Booking Widget ─────────────────────────────────────────────── */

function BookingWidget() {
  const [pickup, setPickup]   = useState("airport");
  const [vehicle, setVehicle] = useState("suv");
  const [tripType, setTrip]   = useState<"oneway"|"return">("oneway");

  return (
    <div style={{ ...GLASS, borderRadius: 28, padding: "28px 32px", border: "1px solid rgba(212,175,55,0.22)" }}>
      {/* Heading */}
      <div style={{ marginBottom: 22 }}>
        <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.22em", color: `rgba(212,175,55,0.80)`,
          textTransform: "uppercase" }}>Smart Booking</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px,2.4vw,30px)",
          color: "#fff", fontWeight: 500, marginTop: 4 }}>
          Plan Your Transfer
        </h2>
      </div>

      {/* Pickup type tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 22, flexWrap: "wrap" }}>
        {PICKUP_TYPES.map(({ id, label, Icon }) => (
          <button key={id} type="button" onClick={() => setPickup(id)}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "7px 14px", borderRadius: 100, cursor: "pointer",
              fontSize: 12, fontWeight: 600, transition: "all 0.18s ease",
              background: pickup === id ? `rgba(212,175,55,0.18)` : "rgba(255,255,255,0.05)",
              border: pickup === id ? `1px solid rgba(212,175,55,0.55)` : "1px solid rgba(255,255,255,0.10)",
              color: pickup === id ? GL : "rgba(191,199,213,0.65)",
            }}>
            <Icon style={{ width: 13, height: 13 }} />
            {label}
          </button>
        ))}
      </div>

      {/* Two-column location inputs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 0, marginBottom: 16, alignItems: "center" }}>
        <FieldBox label="Pickup Location" placeholder={
          pickup === "airport" ? "Jeddah King Abdulaziz International" :
          pickup === "hotel"   ? "Enter hotel name" :
          pickup === "station" ? "Haramain High-Speed Rail" : "Enter pickup location"
        } icon={MapPin} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
          width: 36, height: 36, borderRadius: "50%", background: "rgba(212,175,55,0.14)",
          border: "1px solid rgba(212,175,55,0.35)", flexShrink: 0, margin: "0 8px" }}>
          <ArrowRight style={{ width: 14, height: 14, color: GL }} />
        </div>
        <FieldBox label="Drop-off Location" placeholder="Makkah — Hotel near Haram" icon={MapPin} />
      </div>

      {/* Row 2: Date | Time | Pax | Bags */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16 }}>
        <FieldBox label="Date"       placeholder="15 Oct 2026"  icon={Calendar} />
        <FieldBox label="Time"       placeholder="14:30"         icon={Clock}    />
        <FieldBox label="Passengers" placeholder="2 Adults"      icon={Users}    />
        <FieldBox label="Luggage"    placeholder="3 bags"        icon={Luggage}  />
      </div>

      {/* Row 3: Flight | Vehicle | Meet & Greet | Trip type */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 22 }}>
        <FieldBox label="Flight Number" placeholder="EK 009 (auto-track)" icon={Plane} />
        <div>
          <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "rgba(191,199,213,0.50)",
            letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 6 }}>Vehicle Class</label>
          <div style={{ display: "flex", gap: 4 }}>
            {["Economy","Business","VIP"].map(v => (
              <button key={v} type="button"
                onClick={() => setVehicle(v.toLowerCase())}
                style={{
                  flex: 1, padding: "9px 0", fontSize: 11, fontWeight: 600, cursor: "pointer",
                  borderRadius: 10, border: "1px solid",
                  background: vehicle === v.toLowerCase() ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.04)",
                  borderColor: vehicle === v.toLowerCase() ? "rgba(212,175,55,0.55)" : "rgba(255,255,255,0.10)",
                  color: vehicle === v.toLowerCase() ? GL : "rgba(191,199,213,0.55)",
                  transition: "all 0.18s",
                }}>{v}</button>
            ))}
          </div>
        </div>
        <div>
          <label style={{ display: "block", fontSize: 10, fontWeight: 600, color: "rgba(191,199,213,0.50)",
            letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 6 }}>Trip Type</label>
          <div style={{ display: "flex", gap: 4 }}>
            {(["oneway","return"] as const).map(t => (
              <button key={t} type="button" onClick={() => setTrip(t)}
                style={{
                  flex: 1, padding: "9px 0", fontSize: 11, fontWeight: 600, cursor: "pointer",
                  borderRadius: 10, border: "1px solid",
                  background: tripType === t ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.04)",
                  borderColor: tripType === t ? "rgba(212,175,55,0.55)" : "rgba(255,255,255,0.10)",
                  color: tripType === t ? GL : "rgba(191,199,213,0.55)",
                  transition: "all 0.18s",
                }}>{t === "oneway" ? "One Way" : "Return"}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar: promo + CTA */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <FieldBox label="" placeholder="Promo code" icon={CreditCard}
          style={{ flex: 1, marginBottom: 0 }} />
        <motion.button type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          style={{
            display: "flex", alignItems: "center", gap: 10, padding: "14px 28px",
            borderRadius: 14, cursor: "pointer", flexShrink: 0,
            background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
            border: "none", color: "#08131F", fontWeight: 800, fontSize: 14,
            boxShadow: "0 0 32px rgba(212,175,55,0.35)",
          }}>
          <Car style={{ width: 18, height: 18 }} />
          Find My Transfer
        </motion.button>
      </div>
    </div>
  );
}

function FieldBox({ label, placeholder, icon: Icon, style: extraStyle }: {
  label: string; placeholder: string; icon: typeof MapPin; style?: React.CSSProperties;
}) {
  return (
    <div style={{ marginBottom: 0, ...extraStyle }}>
      {label && (
        <label style={{ display: "block", fontSize: 10, fontWeight: 600,
          color: "rgba(191,199,213,0.50)", letterSpacing: "0.14em",
          textTransform: "uppercase", marginBottom: 6 }}>
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        <Icon style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
          width: 14, height: 14, color: `rgba(212,175,55,0.60)` }} />
        <input
          type="text"
          placeholder={placeholder}
          style={{
            width: "100%", padding: "10px 12px 10px 34px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.10)",
            borderRadius: 12, color: "#fff", fontSize: 12.5,
            outline: "none", boxSizing: "border-box",
            fontFamily: "'Inter', sans-serif",
          }}
          onFocus={e => { (e.target as HTMLInputElement).style.borderColor = "rgba(212,175,55,0.50)"; }}
          onBlur={e => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.10)"; }}
        />
      </div>
    </div>
  );
}

/* ─── Route Map (SVG) ────────────────────────────────────────────── */

function RouteMap() {
  return (
    <div style={{ ...GLASS, borderRadius: 28, overflow: "hidden", position: "relative", minHeight: 340 }}>
      {/* Dark map-style background */}
      <div style={{ position: "absolute", inset: 0,
        background: "linear-gradient(160deg, #0a1e35 0%, #07141f 100%)" }} />
      {/* Grid lines */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.08 }}
        viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice">
        {[...Array(12)].map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 30} x2="800" y2={i * 30} stroke="#D4AF37" strokeWidth="0.5" />
        ))}
        {[...Array(28)].map((_, i) => (
          <line key={`v${i}`} x1={i * 30} y1="0" x2={i * 30} y2="340" stroke="#D4AF37" strokeWidth="0.5" />
        ))}
      </svg>

      {/* Route SVG */}
      <svg viewBox="0 0 800 340" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        preserveAspectRatio="xMidYMid meet">
        {/* Glow behind route */}
        <path d="M 130 90 C 180 160, 250 220, 480 270" fill="none"
          stroke="rgba(212,175,55,0.20)" strokeWidth="20" strokeLinecap="round" />
        {/* Route dashes */}
        <motion.path d="M 130 90 C 180 160, 250 220, 480 270" fill="none"
          stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut", delay: 0.4 }} />

        {/* Jeddah pin */}
        <circle cx={130} cy={90} r={16} fill="rgba(212,175,55,0.14)" stroke="rgba(212,175,55,0.50)" strokeWidth="1.5" />
        <circle cx={130} cy={90} r={7}  fill="#D4AF37" />
        <circle cx={130} cy={90} r={3}  fill="#fffbe6" />
        <text x={148} y={86} fontSize="11" fill="#F3C969" fontWeight="700"
          style={{ fontFamily: "'Inter',sans-serif" }}>Jeddah Airport</text>
        <text x={148} y={100} fontSize="9.5" fill="rgba(191,199,213,0.55)"
          style={{ fontFamily: "'Inter',sans-serif" }}>King Abdulaziz Int'l</text>

        {/* Makkah pin */}
        <circle cx={480} cy={270} r={18} fill="rgba(212,175,55,0.18)" stroke="#D4AF37" strokeWidth="2" />
        <circle cx={480} cy={270} r={8}  fill="#F3C969" />
        <circle cx={480} cy={270} r={3.5} fill="#fffbe6" />
        <text x={502} y={266} fontSize="11" fill="#F3C969" fontWeight="700"
          style={{ fontFamily: "'Inter',sans-serif" }}>Makkah</text>
        <text x={502} y={280} fontSize="9.5" fill="rgba(191,199,213,0.55)"
          style={{ fontFamily: "'Inter',sans-serif" }}>The Holy Sanctuary</text>

        {/* Distance badge */}
        <rect x={260} y={158} rx={8} width={76} height={26} fill="rgba(8,18,32,0.90)"
          stroke="rgba(212,175,55,0.40)" strokeWidth="1" />
        <text x={298} y={175} textAnchor="middle" fontSize="10" fill="#F3C969" fontWeight="700"
          style={{ fontFamily: "'Inter',sans-serif" }}>92 km · 1h 20m</text>

        {/* Animated car dot */}
        <motion.circle r={6} fill="#F3C969"
          style={{ filter: "drop-shadow(0 0 6px rgba(212,175,55,0.80))" }}
          initial={{ cx: 130, cy: 90 }}
          animate={{ cx: [130, 200, 300, 400, 480], cy: [90, 130, 180, 240, 270] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5, delay: 2.4 }} />
      </svg>

      {/* Info strip */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
        background: "linear-gradient(0deg, rgba(7,14,28,0.95) 60%, transparent 100%)",
        padding: "16px 28px", display: "flex", gap: 32, alignItems: "center" }}>
        {[
          { Icon: Route,  label: "Distance",  val: "92 km"   },
          { Icon: Timer,  label: "Duration",  val: "1h 20m"  },
          { Icon: Car,    label: "Route",     val: "Highway 40" },
          { Icon: Zap,    label: "Live Traffic", val: "Clear" },
        ].map(({ Icon, label, val }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon style={{ width: 14, height: 14, color: G, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 9, color: "rgba(191,199,213,0.45)", letterSpacing: "0.12em",
                textTransform: "uppercase" }}>{label}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>{val}</div>
            </div>
          </div>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6,
          padding: "6px 14px", borderRadius: 100,
          background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.35)" }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e" }}>
            <motion.div style={{ width: "100%", height: "100%", borderRadius: "50%",
              background: "#22c55e", opacity: 0.5 }}
              animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }} />
          </div>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#22c55e" }}>Live Traffic Active</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Vehicle Showcase (full-screen) ────────────────────────────── */

function VehicleShowcase() {
  const [idx, setIdx] = useState(0);
  const v = vehicles[idx];

  const prev = () => setIdx(i => (i - 1 + vehicles.length) % vehicles.length);
  const next = () => setIdx(i => (i + 1) % vehicles.length);

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", minHeight: 600, overflow: "hidden" }}>

      {/* ── Background image with crossfade ── */}
      <AnimatePresence mode="sync">
        <motion.div key={v.id}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          style={{ position: "absolute", inset: 0 }}>
          <img src={v.image} alt={v.name}
            style={{ width: "100%", height: "100%", objectFit: "cover",
              filter: "brightness(0.45) saturate(0.80)" }} />
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay — heavy bottom-left for readability */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(120deg, rgba(7,13,24,0.88) 0%, rgba(7,13,24,0.55) 50%, rgba(7,13,24,0.10) 100%)" }} />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(0deg, rgba(7,13,24,0.92) 0%, transparent 48%)" }} />

      {/* ── Tab navigation bar ── */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10,
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(7,13,24,0.72)", backdropFilter: "blur(18px)" }}>
        <div style={{ display: "flex", gap: 0, overflowX: "auto", scrollbarWidth: "none" }}>
          {vehicles.map((veh, i) => (
            <button key={veh.id} type="button" onClick={() => setIdx(i)}
              style={{
                padding: "14px 22px", cursor: "pointer", whiteSpace: "nowrap",
                fontSize: 11, fontWeight: 700, letterSpacing: "0.10em",
                textTransform: "uppercase", border: "none",
                background: "transparent",
                color: i === idx ? GL : "rgba(191,199,213,0.45)",
                borderBottom: i === idx ? `2px solid ${G}` : "2px solid transparent",
                transition: "all 0.20s ease",
                marginBottom: -1,
              }}>
              {veh.tabLabel}
            </button>
          ))}
        </div>
      </div>

      {/* ── Bottom-left content overlay ── */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 5,
        padding: "0 56px 52px" }}>
        <AnimatePresence mode="wait">
          <motion.div key={v.id}
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: 560 }}>

            {/* Category label */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 18, height: 2, background: G, borderRadius: 1 }} />
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.26em",
                color: GL, textTransform: "uppercase" }}>Transportation</span>
            </div>

            {/* Tagline */}
            <p style={{ fontSize: "clamp(15px,1.5vw,18px)", color: "rgba(191,199,213,0.80)",
              lineHeight: 1.55, marginBottom: 10 }}>
              {v.tagline}
            </p>
            <p style={{ fontSize: 13, color: "rgba(191,199,213,0.55)", lineHeight: 1.60, marginBottom: 18 }}>
              {v.desc}
            </p>

            {/* Badge + vehicle name */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              {v.badge && (
                <span style={{ fontSize: 10, fontWeight: 800, padding: "3px 10px",
                  borderRadius: 4, letterSpacing: "0.12em",
                  background: "rgba(212,175,55,0.90)", color: "#08131F" }}>
                  {v.badge}
                </span>
              )}
            </div>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900,
              fontSize: "clamp(28px,3.5vw,46px)", color: "#fff", letterSpacing: "0.04em",
              lineHeight: 1.0, marginBottom: 16 }}>
              {v.name}
            </h2>

            {/* Pax / bags */}
            <div style={{ display: "flex", gap: 20, marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: "rgba(191,199,213,0.70)",
                display: "flex", alignItems: "center", gap: 6 }}>
                <Users style={{ width: 15, height: 15, color: GL }} />
                {v.pax} Passengers
              </span>
              <span style={{ fontSize: 13, color: "rgba(191,199,213,0.70)",
                display: "flex", alignItems: "center", gap: 6 }}>
                <Luggage style={{ width: 15, height: 15, color: GL }} />
                {v.bags} Luggage
              </span>
            </div>

            {/* Feature chips */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
              {v.features.map(f => (
                <span key={f} style={{ fontSize: 11, fontWeight: 600,
                  padding: "5px 12px", borderRadius: 6,
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.13)",
                  color: "rgba(255,255,255,0.80)" }}>
                  {f}
                </span>
              ))}
            </div>

            {/* Price + CTA row */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div>
                <span style={{ fontSize: 10, color: "rgba(191,199,213,0.40)",
                  textTransform: "uppercase", letterSpacing: "0.12em" }}>From</span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontFamily: "'Playfair Display', serif",
                    fontSize: 32, fontWeight: 700, color: "#fff" }}>
                    {v.price.toLocaleString()}
                  </span>
                  <span style={{ fontSize: 13, color: "rgba(191,199,213,0.55)" }}>
                    {v.currency}{v.unit}
                  </span>
                </div>
              </div>
              <motion.button type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                style={{ padding: "13px 30px", borderRadius: 10, cursor: "pointer",
                  background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
                  border: "none", color: "#08131F", fontWeight: 800, fontSize: 13,
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  boxShadow: "0 0 28px rgba(212,175,55,0.38)" }}>
                Book Now
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Prev / Next arrow ── */}
      <motion.button type="button" onClick={next} whileHover={{ scale: 1.08 }}
        style={{ position: "absolute", right: 56, top: "50%", transform: "translateY(-50%)",
          zIndex: 10, width: 50, height: 50, borderRadius: "50%", cursor: "pointer",
          background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.16)",
          display: "flex", alignItems: "center", justifyContent: "center" }}>
        <ChevronRight style={{ width: 22, height: 22, color: "#fff" }} />
      </motion.button>

      {/* ── Numbered indicators (right edge) ── */}
      <div style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)",
        zIndex: 10, display: "flex", flexDirection: "column", gap: 10, marginRight: 4 }}>
        {vehicles.map((veh, i) => (
          <button key={veh.id} type="button" onClick={() => setIdx(i)}
            style={{
              width: 28, height: 28, borderRadius: "50%", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 9, fontWeight: 700,
              background: i === idx ? "rgba(212,175,55,0.85)" : "rgba(255,255,255,0.08)",
              border: i === idx ? "none" : "1px solid rgba(255,255,255,0.14)",
              color: i === idx ? "#08131F" : "rgba(255,255,255,0.45)",
              transition: "all 0.22s ease",
            }}>
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Journey Timeline ───────────────────────────────────────────── */

function JourneyTimeline() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {timelineSteps.map((step, i) => {
        const { Icon, label, sub, done } = step;
        const active = !done && (i === 0 || timelineSteps[i - 1]?.done);
        return (
          <motion.div key={label}
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.40 }}
            style={{ display: "flex", alignItems: "flex-start", gap: 0 }}>
            {/* Left: connector + node */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 48, flexShrink: 0 }}>
              <div style={{
                width: 38, height: 38, borderRadius: "50%", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: done ? "rgba(212,175,55,0.22)" : active ? "rgba(212,175,55,0.10)" : "rgba(255,255,255,0.04)",
                border: done ? `2px solid ${G}` : active ? `2px solid rgba(212,175,55,0.40)` : "1px solid rgba(255,255,255,0.12)",
                boxShadow: done ? `0 0 14px rgba(212,175,55,0.35)` : "none",
                position: "relative",
              }}>
                {active && (
                  <motion.div style={{ position: "absolute", inset: -6, borderRadius: "50%",
                    border: "1.5px solid rgba(212,175,55,0.55)" }}
                    animate={{ scale: [1, 1.4], opacity: [0.7, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }} />
                )}
                <Icon style={{ width: 16, height: 16,
                  color: done ? GL : active ? GL : "rgba(191,199,213,0.35)" }} />
              </div>
              {i < timelineSteps.length - 1 && (
                <div style={{ width: 2, flex: 1, minHeight: 28, margin: "4px 0",
                  background: done ? `linear-gradient(180deg,${G},rgba(212,175,55,0.3))` : "rgba(255,255,255,0.07)",
                  borderRadius: 1 }} />
              )}
            </div>

            {/* Right: content */}
            <div style={{ paddingLeft: 12, paddingBottom: i < timelineSteps.length - 1 ? 20 : 0,
              paddingTop: 8 }}>
              <div style={{ fontSize: 14, fontWeight: done || active ? 700 : 500,
                color: done ? "#fff" : active ? GL : "rgba(191,199,213,0.45)" }}>
                {label}
              </div>
              <div style={{ fontSize: 11, color: done ? "rgba(191,199,213,0.55)" : "rgba(191,199,213,0.30)",
                marginTop: 2 }}>
                {sub}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ─── Add-ons ────────────────────────────────────────────────────── */

function AddOnsGrid() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
      {addons.map(({ id, label, sub, icon: Icon, price }) => {
        const on = selected.has(id);
        return (
          <motion.button key={id} type="button" onClick={() => toggle(id)}
            whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
            style={{
              borderRadius: 18, padding: "14px 12px", cursor: "pointer", textAlign: "center",
              background: on ? "rgba(212,175,55,0.14)" : "rgba(17,24,39,0.65)",
              border: `1px solid ${on ? "rgba(212,175,55,0.55)" : "rgba(255,255,255,0.08)"}`,
              boxShadow: on ? "0 0 18px rgba(212,175,55,0.18)" : "none",
              transition: "all 0.18s ease",
            }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", margin: "0 auto 10px",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: on ? "rgba(212,175,55,0.20)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${on ? "rgba(212,175,55,0.50)" : "rgba(255,255,255,0.09)"}` }}>
              <Icon style={{ width: 16, height: 16, color: on ? GL : "rgba(191,199,213,0.55)" }} />
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: on ? "#fff" : "rgba(191,199,213,0.75)",
              marginBottom: 2 }}>{label}</div>
            <div style={{ fontSize: 10, color: "rgba(191,199,213,0.40)", marginBottom: 6 }}>{sub}</div>
            <div style={{ fontSize: 11, fontWeight: 700,
              color: price === 0 ? "#22c55e" : on ? GL : "rgba(191,199,213,0.50)" }}>
              {price === 0 ? "Free" : `+ £${price}`}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────── */

export default function Transfers() {

  return (
    <div style={{ background: "#08131F", minHeight: "100vh", color: "#fff" }}>

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", height: "92vh", minHeight: 560, overflow: "hidden",
        display: "flex", alignItems: "center" }}>
        {/* Background */}
        <img src="https://images.unsplash.com/photo-1558981852-426c349a7c8e?fm=jpg&q=80&w=1920&auto=format&fit=crop"
          alt="Luxury transfer vehicle"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", filter: "brightness(0.42) saturate(0.85)" }} />
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(100deg, rgba(8,19,31,0.90) 0%, rgba(8,19,31,0.55) 55%, rgba(8,19,31,0.20) 100%)" }} />
        <div style={{ position: "absolute", inset: 0,
          background: "radial-gradient(60% 80% at 0% 60%, rgba(212,175,55,0.07) 0%, transparent 70%)" }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto",
          padding: "0 48px", width: "100%" }}>
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.70, ease: [0.16, 1, 0.3, 1] }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.28em",
              color: `rgba(212,175,55,0.85)`, textTransform: "uppercase" }}>
              Airport · Hotel · Holy Sites
            </span>
            <h1 style={{ fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(42px,5.5vw,80px)", color: "#fff", fontWeight: 500,
              lineHeight: 0.95, margin: "14px 0 18px", maxWidth: 640 }}>
              Airport &amp; Intercity<br />
              <span style={{ color: G }}>Transfers</span>
            </h1>
            <p style={{ fontSize: "clamp(14px,1.4vw,17px)", color: "rgba(191,199,213,0.78)",
              lineHeight: 1.65, maxWidth: 480, marginBottom: 36 }}>
              Seamless luxury ground transport — from the moment your flight lands to the steps of the Haram.
            </p>

            {/* Live badges */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 36 }}>
              {[
                { text: "Live Pricing", dot: "#22c55e" },
                { text: "24/7 Available", dot: G       },
                { text: "Flight Tracking", dot: "#60a5fa" },
              ].map(({ text, dot }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 7,
                  padding: "7px 16px", borderRadius: 100,
                  background: "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.12)" }}>
                  <div style={{ width: 7, height: 7, borderRadius: "50%", background: dot }}>
                    <motion.div style={{ width: "100%", height: "100%", borderRadius: "50%",
                      background: dot, opacity: 0.5 }}
                      animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ display: "flex", gap: 14 }}>
              <motion.button type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "15px 32px",
                  borderRadius: 14, cursor: "pointer",
                  background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
                  border: "none", color: "#08131F", fontWeight: 800, fontSize: 15,
                  boxShadow: "0 0 36px rgba(212,175,55,0.40)" }}>
                <Car style={{ width: 18, height: 18 }} />
                Book Your Transfer
              </motion.button>
              <motion.button type="button" whileHover={{ scale: 1.03 }}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "15px 28px",
                  borderRadius: 14, cursor: "pointer",
                  background: "rgba(255,255,255,0.07)", backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.18)", color: "#fff", fontWeight: 700, fontSize: 15 }}>
                View Fleet
                <ChevronRight style={{ width: 16, height: 16 }} />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)" }}
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <div style={{ width: 28, height: 44, borderRadius: 14,
            border: "2px solid rgba(212,175,55,0.35)",
            display: "flex", alignItems: "flex-start", justifyContent: "center", padding: 6 }}>
            <motion.div style={{ width: 4, height: 8, borderRadius: 2, background: G }}
              animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }} />
          </div>
        </motion.div>
      </section>

      {/* ══ BOOKING WIDGET ══ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 48px" }}>
        <ScrollReveal>
          <BookingWidget />
        </ScrollReveal>
      </section>

      {/* ══ ROUTE MAP ══ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px 64px" }}>
        <ScrollReveal>
          <div style={{ marginBottom: 28 }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.22em",
              color: `rgba(212,175,55,0.80)`, textTransform: "uppercase" }}>Route Visualisation</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px,3vw,38px)", color: "#fff", fontWeight: 500, marginTop: 6 }}>
              Your Journey, Mapped
            </h2>
          </div>
          <RouteMap />
        </ScrollReveal>
      </section>

      {/* ══ VEHICLE FLEET (full-screen showcase) ══ */}
      <section>
        <VehicleShowcase />
      </section>

      {/* ══ JOURNEY TIMELINE + ADDONS ══ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px 64px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 24, alignItems: "start" }}>
          {/* Timeline */}
          <ScrollReveal>
            <div style={{ ...GLASS, borderRadius: 28, padding: "32px 28px" }}>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.22em",
                color: `rgba(212,175,55,0.80)`, textTransform: "uppercase", display: "block", marginBottom: 6 }}>
                Journey Flow
              </span>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#fff",
                fontWeight: 500, marginBottom: 28 }}>
                Your Arrival Experience
              </h3>
              <JourneyTimeline />
            </div>
          </ScrollReveal>

          {/* Driver card preview */}
          <ScrollReveal delay={0.12}>
            <div style={{ ...GLASS, borderRadius: 28, padding: "32px 28px" }}>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.22em",
                color: `rgba(212,175,55,0.80)`, textTransform: "uppercase", display: "block", marginBottom: 6 }}>
                Your Driver
              </span>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#fff",
                fontWeight: 500, marginBottom: 24 }}>
                Meet Your Chauffeur
              </h3>

              {/* Driver card */}
              <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24 }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg, rgba(212,175,55,0.30), rgba(212,175,55,0.10))",
                  border: `2px solid ${G}`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 28 }}>👨</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Ahmed Al-Ghamdi</div>
                  <div style={{ fontSize: 11, color: "rgba(191,199,213,0.55)", margin: "2px 0 6px" }}>
                    Licensed Chauffeur · 8 years
                  </div>
                  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} style={{ width: 13, height: 13, fill: GL, color: GL }} />
                    ))}
                    <span style={{ fontSize: 12, color: "rgba(191,199,213,0.55)", marginLeft: 4 }}>4.98 (412)</span>
                  </div>
                </div>
              </div>

              {/* Vehicle info */}
              {[
                { label: "Vehicle",   val: "Mercedes V-Class · Black" },
                { label: "Plate",     val: "JED · A · 2847"           },
                { label: "Language",  val: "Arabic · English · Urdu"   },
                { label: "ETA",       val: "3 min away"                },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between",
                  padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ fontSize: 11, color: "rgba(191,199,213,0.45)" }}>{label}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{val}</span>
                </div>
              ))}

              {/* Contact buttons */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 20 }}>
                {[
                  { Icon: Phone,          label: "Call Driver",   bg: "rgba(34,197,94,0.14)", border: "rgba(34,197,94,0.35)", color: "#22c55e" },
                  { Icon: MessageCircle,  label: "WhatsApp",      bg: "rgba(34,197,94,0.14)", border: "rgba(34,197,94,0.35)", color: "#22c55e" },
                ].map(({ Icon, label, bg, border, color }) => (
                  <motion.button key={label} type="button" whileHover={{ scale: 1.02 }}
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      padding: "11px 0", borderRadius: 12, cursor: "pointer",
                      background: bg, border: `1px solid ${border}`, color, fontSize: 12, fontWeight: 700 }}>
                    <Icon style={{ width: 15, height: 15 }} />
                    {label}
                  </motion.button>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══ ADD-ONS ══ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px 64px" }}>
        <ScrollReveal>
          <div style={{ marginBottom: 32 }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.22em",
              color: `rgba(212,175,55,0.80)`, textTransform: "uppercase" }}>Extras</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(26px,3vw,38px)", color: "#fff", fontWeight: 500, marginTop: 6 }}>
              Enhance Your Journey
            </h2>
            <p style={{ fontSize: 14, color: "rgba(191,199,213,0.55)", marginTop: 8 }}>
              Select optional add-ons to tailor your transfer experience.
            </p>
          </div>
          <AddOnsGrid />
        </ScrollReveal>
      </section>

      {/* ══ SERVICE BADGES ══ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px 64px" }}>
        <ScrollReveal>
          <div style={{ ...GLASS, borderRadius: 28, padding: "36px 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.22em",
                color: `rgba(212,175,55,0.80)`, textTransform: "uppercase" }}>Why UGOUmrah</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(24px,2.8vw,36px)", color: "#fff", fontWeight: 500, marginTop: 6 }}>
                Trusted by Pilgrims Worldwide
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
              {serviceBadges.map(({ Icon, label }, i) => (
                <motion.div key={label}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.38 }}
                  style={{ display: "flex", alignItems: "center", gap: 12,
                    padding: "14px 16px", borderRadius: 16,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.28)" }}>
                    <Icon style={{ width: 16, height: 16, color: GL }} />
                  </div>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: "rgba(255,255,255,0.82)", lineHeight: 1.3 }}>
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ══ BOTTOM CTA ══ */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px 96px" }}>
        <ScrollReveal>
          <div style={{ position: "relative", borderRadius: 32, overflow: "hidden",
            padding: "56px 64px", textAlign: "center" }}>
            <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?fm=jpg&q=80&w=1600&auto=format&fit=crop"
              alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover", filter: "brightness(0.25) saturate(0.7)" }} />
            <div style={{ position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(8,19,31,0.85), rgba(8,19,31,0.65))" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.28em",
                color: `rgba(212,175,55,0.85)`, textTransform: "uppercase" }}>
                Ready to Book?
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(30px,4vw,52px)", color: "#fff", fontWeight: 500,
                margin: "12px 0 16px", lineHeight: 1.1 }}>
                Your Arrival, Perfectly Planned
              </h2>
              <p style={{ fontSize: 15, color: "rgba(191,199,213,0.70)",
                maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.65 }}>
                From flight landing to Haram steps — every moment of your journey, taken care of.
              </p>
              <motion.button type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                style={{ display: "inline-flex", alignItems: "center", gap: 10,
                  padding: "16px 40px", borderRadius: 16, cursor: "pointer",
                  background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`,
                  border: "none", color: "#08131F", fontWeight: 800, fontSize: 16,
                  boxShadow: "0 0 40px rgba(212,175,55,0.45)" }}>
                <Car style={{ width: 20, height: 20 }} />
                Book Your Transfer Now
                <ArrowRight style={{ width: 18, height: 18 }} />
              </motion.button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
