import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "wouter";
import {
  X, Plane, FileCheck, Home, TreePalm, Compass, CalendarCheck,
  Heart, FileText, Settings, LifeBuoy, Sparkles, Download,
  Shield, Users, Lock, Accessibility, Globe, ChevronDown,
  ChevronRight, Hotel, Car, CreditCard, Moon, Sun, Smartphone,
  AlertCircle, Navigation, Map, Layers, Wallet, type LucideIcon,
} from "lucide-react";

/* ─── custom glyphs ───────────────────────────────────────────────── */

function KaabaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M12 3 3 6.5v11L12 21l9-3.5v-11L12 3Z" fill="currentColor" opacity="0.9" />
      <path d="M3 9.4 12 12.9l9-3.5" stroke="#F3C969" strokeWidth="1.4" />
      <path d="M12 12.9V21" stroke="#F3C969" strokeWidth="0.9" opacity="0.5" />
      <path d="M7 8.2l5 1.94 5-1.94" stroke="#F3C969" strokeWidth="0.7" opacity="0.4" />
    </svg>
  );
}

function MosqueIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M12 3c2.2 1.6 3.4 3.3 3.4 5.1 0 1.3-1.1 2.4-3.4 2.4S8.6 9.4 8.6 8.1C8.6 6.3 9.8 4.6 12 3Z" fill="currentColor" />
      <path d="M5 21v-8.2c0-1.4 3.1-2.3 7-2.3s7 .9 7 2.3V21" fill="currentColor" opacity="0.92" />
      <path d="M4 21h16" stroke="#F3C969" strokeWidth="1.2" />
      <path d="M12 6.4V3" stroke="#F3C969" strokeWidth="0.9" />
      <path d="M10 10.8h4" stroke="#F3C969" strokeWidth="0.7" opacity="0.5" />
    </svg>
  );
}

/* ─── types ───────────────────────────────────────────────────────── */

type AnyIcon = LucideIcon | (({ className }: { className?: string }) => React.JSX.Element);

interface NavEntry {
  label: string;
  desc: string;
  Icon: LucideIcon;
  href: string;
  active?: boolean;
  gold?: boolean;
}

interface NavSection {
  label: string;
  items: NavEntry[];
}

/* ─── left panel data ─────────────────────────────────────────────── */

const leftPanelSections: NavSection[] = [
  {
    label: "My Journey",
    items: [
      { label: "Journey Planner",   desc: "Plan your sacred journey",   Icon: Compass,      href: "/packages",    active: true },
      { label: "My Bookings",       desc: "Manage your trips",           Icon: CalendarCheck, href: "/dashboard" },
      { label: "Saved Trips",       desc: "Your favourite journeys",     Icon: Heart,         href: "/dashboard"  },
      { label: "Travel Documents",  desc: "Visa, tickets & more",        Icon: FileText,      href: "/visa"       },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "Visa Center",        desc: "Apply & track your visa",    Icon: FileCheck,  href: "/visa"      },
      { label: "Flights",            desc: "Book & manage flights",      Icon: Plane,      href: "/transfers" },
      { label: "Hotels",             desc: "Accommodation near Haram",   Icon: Hotel,      href: "/hotels"    },
      { label: "Transfers",          desc: "Airport & city transfers",   Icon: Car,        href: "/transfers" },
      { label: "Tours & Experiences",desc: "Explore Saudi Arabia",       Icon: TreePalm,   href: "/tours"     },
    ],
  },
  {
    label: "Digital",
    items: [
      { label: "AI Concierge",  desc: "Your guide, 24/7",      Icon: Sparkles, href: "/ai-concierge",  gold: true },
      { label: "Pilgrim Wallet",desc: "Manage your funds",     Icon: Wallet,   href: "/pilgrim-wallet"            },
    ],
  },
  {
    label: "Explore",
    items: [
      { label: "Prayer Times",     desc: "Current prayer schedule",  Icon: Moon,       href: "/"          },
      { label: "Qibla",            desc: "Find your direction",       Icon: Navigation, href: "/"          },
      { label: "Ziyarah Planner",  desc: "Plan sacred site visits",   Icon: Map,        href: "/tours"     },
    ],
  },
  {
    label: "Help",
    items: [
      { label: "Emergency Support", desc: "Available 24/7",           Icon: AlertCircle, href: "/ai-concierge" },
      { label: "Settings",          desc: "Preferences & security",   Icon: Settings,    href: "/dashboard"    },
      { label: "Download App",      desc: "Your journey, in hand",    Icon: Download,    href: "/"             },
    ],
  },
];

/* ─── right panel quick actions ──────────────────────────────────── */

const quickActions = [
  { label: "Build My Journey", Icon: Compass,   href: "/packages",       primary: true },
  { label: "Find Packages",    Icon: TreePalm,  href: "/packages"                      },
  { label: "Hotels",           Icon: Hotel,     href: "/hotels"                        },
  { label: "Flights",          Icon: Plane,     href: "/transfers"                     },
  { label: "Visa",             Icon: FileCheck, href: "/visa"                          },
  { label: "Transfers",        Icon: Car,       href: "/transfers"                     },
  { label: "AI Concierge",     Icon: Sparkles,  href: "/ai-concierge"                  },
  { label: "Support",          Icon: LifeBuoy,  href: "/ai-concierge"                  },
  { label: "Agency Portal",    Icon: Users,     href: "/"                              },
];

/* ─── inspirational cards ─────────────────────────────────────────── */

const inspirational = [
  { type: "Quran",      ref: "22:27", text: "And proclaim to the people the Hajj; they will come to you on foot and on every lean camel." },
  { type: "Hadith",     ref: "Bukhari", text: "Whoever performs Hajj and does not commit any obscenity or transgression, he returns clean of sins as on the day his mother bore him." },
  { type: "Travel Dua", ref: "Sunnah", text: "O Allah, I ask You on this journey for goodness and piety, and deeds that please You. O Allah, make this journey easy for us." },
  { type: "Tip",        ref: "Pilgrim Wisdom", text: "Begin with a pure intention. Every step you take toward the Haram, from the moment you leave home, carries reward." },
];

/* ─── journey steps ───────────────────────────────────────────────── */

const journeySteps: { n: number; label: string; sub: string; Icon: AnyIcon; done?: boolean }[] = [
  { n: 1, label: "Planning",   sub: "Packages & dates",      Icon: Compass,      done: true  },
  { n: 2, label: "Visa",       sub: "Documentation",         Icon: FileCheck,    done: true  },
  { n: 3, label: "Flights",    sub: "Travel day",            Icon: Plane,        done: true  },
  { n: 4, label: "Makkah",     sub: "The Holy Sanctuary",    Icon: KaabaIcon                 },
  { n: 5, label: "Madinah",    sub: "City of the Prophet",   Icon: MosqueIcon                },
  { n: 6, label: "Saudi Exp.", sub: "Culture & heritage",    Icon: TreePalm                  },
  { n: 7, label: "Return",     sub: "A heart full of grace", Icon: Home                      },
];

const trustBadges = [
  { Icon: Shield,        label: "Licensed"        },
  { Icon: Lock,          label: "Secure Payments" },
  { Icon: Accessibility, label: "Accessible"      },
  { Icon: Users,         label: "24/7 Support"    },
  { Icon: Sparkles,      label: "AI Powered"      },
];

/* ─── map constants ───────────────────────────────────────────────── */

const VBW = 1000;
const VBH = 600;

const SA_OUTLINE =
  "M 80 68 L 178 12 L 296 14 L 405 36 L 512 52 L 582 86 " +
  "L 655 128 L 728 186 L 758 248 L 790 292 L 862 330 " +
  "L 832 428 L 750 496 L 605 548 L 456 568 L 334 556 " +
  "L 234 524 L 174 465 L 133 375 L 100 284 L 82 196 Z";

type AnyIconT = LucideIcon | (({ className }: { className?: string }) => React.JSX.Element);

interface Landmark {
  id: string;
  title: string;
  sub: string;
  vx: number;
  vy: number;
  href: string;
  Icon: AnyIconT;
  cardAbove?: boolean;
  cardLeft?: boolean;
  image: string;
  hotelCount: number;
}

const landmarks: Landmark[] = [
  { id: "makkah",  title: "Makkah",  sub: "The Holy Sanctuary",  vx: 186, vy: 452, href: "/makkah",  Icon: KaabaIcon,               image: "https://images.pexels.com/photos/11895059/pexels-photo-11895059.jpeg?cs=tinysrgb&w=400",                                          hotelCount: 128 },
  { id: "jeddah",  title: "Jeddah",  sub: "Gateway to the Holy", vx: 124, vy: 420, href: "/hotels",  Icon: Plane,   cardAbove: true,  image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?fm=jpg&q=80&w=400&auto=format&fit=crop",                             hotelCount: 54  },
  { id: "madinah", title: "Madinah", sub: "City of the Prophet", vx: 164, vy: 306, href: "/madinah", Icon: MosqueIcon,               image: "https://images.pexels.com/photos/31297474/pexels-photo-31297474/free-photo-of-madinah.jpeg?auto=compress&cs=tinysrgb&w=400",     hotelCount: 86  },
  { id: "alula",   title: "AlUla",   sub: "Ancient Heritage",    vx: 112, vy: 226, href: "/tours",   Icon: TreePalm, cardAbove: true, image: "https://images.unsplash.com/photo-1704645622368-6a56a5c98c30?fm=jpg&q=80&w=400&auto=format&fit=crop",                            hotelCount: 12  },
];

const bgCities = [
  { name: "Riyadh",   vx: 554, vy: 310, major: true  },
  { name: "Dammam",   vx: 730, vy: 220, major: false },
  { name: "Tabuk",    vx: 106, vy: 166, major: false },
  { name: "Taif",     vx: 218, vy: 476, major: false },
  { name: "Diriyah",  vx: 542, vy: 302, major: false },
  { name: "NEOM",     vx: 68,  vy: 134, major: false },
  { name: "Abha",     vx: 218, vy: 504, major: false },
  { name: "Buraydah", vx: 520, vy: 270, major: false },
];

const cityLights: [number, number][] = [
  [554,310],[546,318],[562,303],[572,296],[540,322],[557,328],[578,314],
  [730,220],[720,228],[738,214],[682,176],[690,183],[674,170],
  [520,270],[528,277],[512,264],
  [472,200],[480,208],
  [218,504],[226,498],
  [325,458],[318,464],
  [405,342],[413,350],
  [610,420],[618,428],
  [150,390],[158,398],
  [124,420],[130,415],
  [68,134],[74,140],
];

// Route: Jeddah → Makkah → Madinah → AlUla
const ROUTE = "M 124 420 L 186 452 C 184 410, 178 360, 164 306 C 156 264, 140 244, 112 226";

// Walking radius rings around Makkah (decorative)
const MAKKAH_RADII = [
  { r: 18, label: "3 min",  opacity: 0.55 },
  { r: 32, label: "5 min",  opacity: 0.40 },
  { r: 52, label: "10 min", opacity: 0.28 },
  { r: 76, label: "15 min", opacity: 0.18 },
  { r: 98, label: "20 min", opacity: 0.10 },
];

// Hotel pins near Makkah
const hotelPins: { vx: number; vy: number; name: string }[] = [
  { vx: 183, vy: 443, name: "Swissôtel Makkah" },
  { vx: 193, vy: 460, name: "Mövenpick Hajar Tower" },
  { vx: 175, vy: 458, name: "Raffles Makkah Palace" },
  { vx: 162, vy: 300, name: "Anwar Al Madinah" },
  { vx: 170, vy: 312, name: "Oberoi Madinah" },
];

/* ─── main component ──────────────────────────────────────────────── */

interface Props {
  open: boolean;
  onClose: () => void;
}

export function JourneyNavigationOverlay({ open, onClose }: Props) {
  const [, navigate] = useLocation();
  const closeBtnRef  = useRef<HTMLButtonElement>(null);
  const [hoveredLandmark, setHoveredLandmark] = useState<string | null>(null);
  const [activeLayer,     setActiveLayer]     = useState<Record<string, boolean>>({
    holyCities: true, hotels: false, flights: false, walking: false, prayer: false,
  });

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        id: i,
        left:  Math.random() * 100,
        top:   Math.random() * 100,
        size:  1.5 + Math.random() * 2.5,
        dur:   9  + Math.random() * 10,
        delay: Math.random() * 6,
        drift: 14 + Math.random() * 24,
      })),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus    = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  const go = (href: string) => { onClose(); if (href) navigate(href); };
  const toggleLayer = (key: string) =>
    setActiveLayer(prev => ({ ...prev, [key]: !prev[key] }));

  const overlay = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="journey-hub"
          role="dialog"
          aria-modal="true"
          aria-label="Journey Hub"
          className="fixed inset-0 z-[9999] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              "radial-gradient(120% 90% at 78% 12%, #10233a 0%, #0b1826 42%, #08131f 100%)",
          }}
        >
          {/* Background glows */}
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{
            background:
              "radial-gradient(38% 42% at 28% 62%, rgba(212,175,55,0.08) 0%, transparent 70%)," +
              "radial-gradient(28% 36% at 68% 28%, rgba(212,175,55,0.05) 0%, transparent 70%)",
          }} />

          {/* Gold dust particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map(p => (
              <motion.span key={p.id} className="absolute rounded-full"
                style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size,
                  background: "rgba(243,201,105,0.50)", boxShadow: "0 0 6px rgba(243,201,105,0.50)" }}
                animate={{ y: [0, -p.drift, 0], opacity: [0.15, 0.55, 0.15] }}
                transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>

          {/* ── Three-column grid ── */}
          <div className="relative flex h-full w-full max-w-[1920px] mx-auto">

            {/* ══ LEFT PANEL ══ */}
            <LeftPanel sections={leftPanelSections} onGo={go} />

            {/* ══ CENTER PANEL ══ */}
            <div className="relative flex min-w-0 flex-1 flex-col px-6 pt-6 pb-4 overflow-hidden">

              {/* Top bar: heading + controls */}
              <div className="flex items-start justify-between">
                <motion.div className="max-w-[440px]"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
                  <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.26em",
                    color: "rgba(212,175,55,0.85)", textTransform: "uppercase" as const }}>
                    Bismillah, Let's Begin Your
                  </span>
                  <h1 style={{ fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(32px,3.8vw,54px)", color: "#fff", fontWeight: 500,
                    lineHeight: 0.95, margin: "6px 0 8px" }}>
                    Sacred <span style={{ color: "#D4AF37" }}>Journey</span>
                  </h1>
                  <p style={{ fontSize: 13, color: "rgba(191,199,213,0.75)", lineHeight: 1.6 }}>
                    From planning to your return — every stage visualised and managed in one place.
                  </p>
                </motion.div>

                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)",
                    borderRadius: 100, padding: "7px 14px", color: "rgba(255,255,255,0.8)",
                    fontSize: 12, cursor: "pointer" }}>
                    <Globe style={{ width: 13, height: 13, opacity: 0.65 }} />
                    EN
                    <ChevronDown style={{ width: 11, height: 11, opacity: 0.45 }} />
                  </button>
                  <motion.button ref={closeBtnRef} type="button" aria-label="Close"
                    onClick={onClose}
                    whileHover={{ rotate: 90, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{ width: 42, height: 42, borderRadius: "50%", border: "1.5px solid rgba(212,175,55,0.55)",
                      background: "rgba(212,175,55,0.06)", color: "#F3C969",
                      display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <X style={{ width: 16, height: 16 }} />
                  </motion.button>
                </div>
              </div>

              {/* Layer toggles */}
              <motion.div className="flex items-center gap-2 mt-4 flex-wrap"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.45 }}>
                <span style={{ fontSize: 10, color: "rgba(191,199,213,0.45)",
                  letterSpacing: "0.15em", textTransform: "uppercase", marginRight: 4 }}>
                  <Layers style={{ width: 11, height: 11, display: "inline", marginRight: 4 }} />Layers
                </span>
                {[
                  { key: "holyCities", label: "Holy Cities" },
                  { key: "hotels",     label: "Hotels"      },
                  { key: "flights",    label: "Flights"     },
                  { key: "walking",    label: "Walking Radius" },
                  { key: "prayer",     label: "Prayer Areas" },
                ].map(({ key, label }) => (
                  <LayerChip key={key} label={label} active={activeLayer[key]}
                    onToggle={() => toggleLayer(key)} />
                ))}
              </motion.div>

              {/* Map */}
              <motion.div className="relative mt-3 flex-1 min-h-0"
                initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.30, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
                <div className="relative w-full h-full" style={{ minHeight: 280 }}>
                  <svg viewBox={`0 0 ${VBW} ${VBH}`}
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="xMidYMid meet"
                    style={{ borderRadius: 20 }}>
                    <defs>
                      <radialGradient id="jh-land" cx="48%" cy="42%" r="66%">
                        <stop offset="0%" stopColor="#122840" />
                        <stop offset="100%" stopColor="#0a1824" />
                      </radialGradient>
                      <radialGradient id="jh-eq" cx="70%" cy="80%" r="40%">
                        <stop offset="0%" stopColor="#1e1508" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="jh-hejaz" x1="0%" y1="0%" x2="26%" y2="0%">
                        <stop offset="0%" stopColor="#08111e" stopOpacity="0.70" />
                        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="jh-redsea" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#061628" />
                        <stop offset="80%" stopColor="#07192e" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="jh-route" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#F3C969" />
                        <stop offset="100%" stopColor="#ffe19a" />
                      </linearGradient>
                      <filter id="jh-routeglow" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="10" />
                      </filter>
                      <filter id="jh-desert">
                        <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" result="noise" seed="11" />
                        <feColorMatrix type="matrix"
                          values="0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 0 0.04  0 0 0 0.10 0"
                          in="noise" result="tex" />
                        <feComposite in="tex" in2="SourceGraphic" operator="arithmetic" k1="0" k2="1" k3="0.25" k4="0" />
                      </filter>
                      <clipPath id="jh-clip"><path d={SA_OUTLINE} /></clipPath>
                      <radialGradient id="jh-pinglow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#F3C969" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Red Sea */}
                    <rect x="0" y="0" width="92" height={VBH} fill="url(#jh-redsea)" opacity="0.85" />
                    <line x1="82" y1="68" x2="82" y2={VBH} stroke="rgba(30,80,140,0.30)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

                    {/* Landmass */}
                    <path d={SA_OUTLINE} fill="url(#jh-land)" />
                    <path d={SA_OUTLINE} fill="rgba(212,175,55,0.025)" filter="url(#jh-desert)" />
                    <rect x="0" y="0" width={VBW} height={VBH} fill="url(#jh-hejaz)"  clipPath="url(#jh-clip)" />
                    <rect x="0" y="0" width={VBW} height={VBH} fill="url(#jh-eq)"     clipPath="url(#jh-clip)" />
                    <path d={SA_OUTLINE} fill="none" stroke="rgba(212,175,55,0.40)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />

                    {/* Country label */}
                    <text x={520} y={314} textAnchor="middle" fontSize="14"
                      fill="rgba(191,199,213,0.12)"
                      style={{ letterSpacing: "14px", fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
                      SAUDI ARABIA
                    </text>

                    {/* City lights */}
                    {cityLights.map(([cx, cy], i) => (
                      <motion.circle key={i} cx={cx} cy={cy} r={1.7}
                        fill="rgba(243,201,105,0.85)"
                        animate={{ opacity: [0.18, 0.82, 0.18] }}
                        transition={{ duration: 3 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.36, ease: "easeInOut" }} />
                    ))}

                    {/* Background cities */}
                    {bgCities.map(c => (
                      <g key={c.name}>
                        <circle cx={c.vx} cy={c.vy} r={c.major ? 5.5 : 3.5} fill="rgba(212,175,55,0.20)" />
                        <circle cx={c.vx} cy={c.vy} r={c.major ? 3 : 2}   fill="rgba(243,201,105,0.75)" />
                        {c.major && <circle cx={c.vx} cy={c.vy} r={10} fill="rgba(212,175,55,0.07)" />}
                        <text x={c.vx + (c.major ? 10 : 7)} y={c.vy + 4}
                          fontSize={c.major ? "13" : "10"}
                          fill={c.major ? "rgba(191,199,213,0.45)" : "rgba(191,199,213,0.28)"}
                          style={{ fontFamily: "'Inter', sans-serif" }}>
                          {c.name}
                        </text>
                      </g>
                    ))}

                    {/* Walking radius rings (layer: walking) — pulsing glow rings */}
                    {activeLayer.walking && MAKKAH_RADII.map(({ r, label, opacity }, i) => (
                      <g key={i}>
                        {/* Filled glow pulse */}
                        <circle cx={186} cy={452} r={r} fill={`rgba(212,175,55,${opacity * 0.25})`}>
                          <animate attributeName="r" values={`${r - 2};${r + 3};${r - 2}`} dur={`${3.5 + i * 0.6}s`} repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.6;0;0.6" dur={`${3.5 + i * 0.6}s`} repeatCount="indefinite" />
                        </circle>
                        {/* Dashed ring */}
                        <circle cx={186} cy={452} r={r} fill="none"
                          stroke={`rgba(212,175,55,${opacity + 0.1})`}
                          strokeWidth="1.3" strokeDasharray="4 5"
                          vectorEffect="non-scaling-stroke" />
                        {/* Label */}
                        <rect x={186 + r + 3} y={452 - 6} width={30} height={11} rx={3}
                          fill="rgba(8,18,32,0.75)" />
                        <text x={186 + r + 6} y={452 + 2.5} fontSize="8.5"
                          fill={`rgba(243,201,105,${opacity + 0.25})`}
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700 }}>
                          {label}
                        </text>
                      </g>
                    ))}

                    {/* Hotel pins layer — upgraded with glow + label badge */}
                    {activeLayer.hotels && hotelPins.map((hp, i) => (
                      <g key={i}>
                        {/* Outer glow */}
                        <circle cx={hp.vx} cy={hp.vy} r={11} fill="rgba(212,175,55,0.07)" />
                        <circle cx={hp.vx} cy={hp.vy} r={8}  fill="rgba(212,175,55,0.10)" />
                        {/* Pin body */}
                        <circle cx={hp.vx} cy={hp.vy} r={5.5}
                          fill="rgba(8,18,32,0.94)"
                          stroke="rgba(212,175,55,0.72)" strokeWidth="1.3" />
                        {/* Star icon */}
                        <text x={hp.vx} y={hp.vy + 3} textAnchor="middle" fontSize="6"
                          fill="#F3C969" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900 }}>★</text>
                        {/* Name badge */}
                        <rect x={hp.vx + 9} y={hp.vy - 7} rx={3}
                          width={hp.name.length * 4.6 + 6} height={11}
                          fill="rgba(6,14,28,0.88)" stroke="rgba(212,175,55,0.28)" strokeWidth="0.8" />
                        <text x={hp.vx + 13} y={hp.vy + 1} fontSize="7.5"
                          fill="rgba(255,255,255,0.82)" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                          {hp.name}
                        </text>
                      </g>
                    ))}

                    {/* Route glow */}
                    <path d={ROUTE} fill="none" stroke="rgba(212,175,55,0.28)" strokeWidth="14"
                      strokeLinecap="round" vectorEffect="non-scaling-stroke" filter="url(#jh-routeglow)" />

                    {/* Animated route */}
                    <motion.path d={ROUTE} fill="none" stroke="url(#jh-route)"
                      strokeWidth="2.8" strokeLinecap="round" strokeDasharray="7 5"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.60, duration: 2.4, ease: "easeInOut" }} />

                    {/* Flight layer — animated airline route from London → Jeddah */}
                    {activeLayer.flights && (
                      <g>
                        {/* Blue glow behind route */}
                        <path d="M 18 20 C 40 80, 60 180, 124 420" fill="none"
                          stroke="rgba(80,140,255,0.18)" strokeWidth="16"
                          strokeLinecap="round" vectorEffect="non-scaling-stroke"
                          filter="url(#jh-routeglow)" />
                        {/* Dashed flight path */}
                        <motion.path d="M 18 20 C 40 80, 60 180, 124 420" fill="none"
                          stroke="rgba(100,160,255,0.75)" strokeWidth="1.6"
                          strokeLinecap="round" strokeDasharray="5 6"
                          vectorEffect="non-scaling-stroke"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 1.8, ease: "easeInOut" }} />
                        {/* Origin label */}
                        <rect x={2} y={10} rx={3} width={52} height={13}
                          fill="rgba(6,14,28,0.88)" stroke="rgba(100,160,255,0.35)" strokeWidth="0.8" />
                        <text x={7} y={20} fontSize="8.5" fill="rgba(130,185,255,0.90)"
                          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700 }}>
                          ✈ LONDON
                        </text>
                        {/* Animated plane dot */}
                        <motion.circle r={4} fill="rgba(130,185,255,0.95)"
                          style={{ filter: "drop-shadow(0 0 5px rgba(100,160,255,0.80))" }}
                          initial={{ cx: 18, cy: 20 }}
                          animate={{ cx: [18, 50, 80, 124], cy: [20, 100, 240, 420] }}
                          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5 }} />
                      </g>
                    )}

                    {/* Landmark halos + pins */}
                    {landmarks.map(lm => {
                      const isH = hoveredLandmark === lm.id;
                      return (
                        <g key={`halo-${lm.id}`}>
                          <circle cx={lm.vx} cy={lm.vy} r="18" fill="none" stroke="#D4AF37" strokeWidth="1">
                            <animate attributeName="r" values="12;24;12" dur="2.6s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.6;0;0.6" dur="2.6s" repeatCount="indefinite" />
                          </circle>
                          <circle cx={lm.vx} cy={lm.vy} r={isH ? 28 : 18}
                            fill="url(#jh-pinglow)" opacity={isH ? 0.80 : 0.45}
                            style={{ transition: "all 0.28s ease" }} />
                          <circle cx={lm.vx} cy={lm.vy} r={4.5} fill="#F3C969" />
                          <circle cx={lm.vx} cy={lm.vy} r={2.5} fill="#fffbe6" />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Landmark glass cards */}
                  {landmarks.map((lm, i) => (
                    <LandmarkCard key={lm.id} lm={lm} index={i}
                      hovered={hoveredLandmark === lm.id}
                      onHover={() => setHoveredLandmark(lm.id)}
                      onLeave={() => setHoveredLandmark(null)}
                      onGo={go} />
                  ))}
                </div>
              </motion.div>

              {/* Journey progress bar */}
              <JourneyProgressBar steps={journeySteps} />

              {/* Bottom trust strip */}
              <motion.div className="flex items-center justify-between gap-3 rounded-[18px] px-5 py-3 mt-3"
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72, duration: 0.5 }}
                style={{ background: "rgba(17,24,39,0.55)", backdropFilter: "blur(28px)",
                  border: "1px solid rgba(255,255,255,0.07)" }}>
                {trustBadges.map(({ Icon, label }) => (
                  <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <Icon style={{ width: 15, height: 15, color: "#D4AF37" }} />
                    <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.75)", whiteSpace: "nowrap" }}>
                      {label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ══ RIGHT PANEL ══ */}
            <RightPanel quickActions={quickActions} onGo={go} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(overlay, document.body);
}

/* ─── Left Panel ─────────────────────────────────────────────────── */

function LeftPanel({ sections, onGo }: { sections: NavSection[]; onGo: (href: string) => void }) {
  return (
    <motion.aside
      className="flex flex-col gap-0 overflow-y-auto"
      style={{ width: "21%", minWidth: 220, maxWidth: 280, padding: "24px 16px 20px 16px",
        borderRight: "1px solid rgba(255,255,255,0.05)", scrollbarWidth: "none" }}
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.16, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>

      {/* Logo */}
      <div style={{ marginBottom: 20 }}>
        <img src="/logo.png" alt="UGO Umrah" style={{ height: 36, objectFit: "contain",
          objectPosition: "left", filter: "brightness(1.08) drop-shadow(0 0 8px rgba(212,175,55,0.30))" }} />
        <span style={{ display: "block", marginTop: 3, fontSize: 7, fontWeight: 300,
          color: "rgba(212,175,55,0.60)", letterSpacing: "0.30em", textTransform: "uppercase" }}>
          Beyond Journey, With Care
        </span>
      </div>

      {sections.map((section, si) => (
        <div key={section.label} style={{ marginBottom: 12 }}>
          <span style={{ display: "block", padding: "2px 4px 6px",
            fontSize: 9.5, fontWeight: 600, letterSpacing: "0.20em",
            color: "rgba(191,199,213,0.40)", textTransform: "uppercase" }}>
            {section.label}
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {section.items.map((item, i) => (
              <LeftNavRow key={item.label} item={item} delay={0.20 + si * 0.04 + i * 0.03} onGo={onGo} />
            ))}
          </div>
        </div>
      ))}

      {/* Quote card */}
      <motion.div className="relative mt-auto overflow-hidden"
        style={{ borderRadius: 18, border: "1px solid rgba(212,175,55,0.22)", flexShrink: 0 }}
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.50 }}>
        <img src="/hero-makkah.png" alt="Makkah"
          style={{ width: "100%", height: 140, objectFit: "cover", filter: "brightness(0.48)" }} />
        <div style={{ position: "absolute", inset: 0,
          background: "linear-gradient(180deg, transparent 20%, rgba(8,19,31,0.95) 100%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 14px" }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 12.5,
            color: "rgba(255,255,255,0.92)", lineHeight: 1.45, margin: 0 }}>
            Every step, a reward.<br />Every intention, accepted.
          </p>
          <span style={{ display: "block", marginTop: 6, fontSize: 9, fontWeight: 600,
            color: "rgba(212,175,55,0.75)", letterSpacing: "0.20em", textTransform: "uppercase" }}>
            Quran 2:186
          </span>
        </div>
      </motion.div>
    </motion.aside>
  );
}

function LeftNavRow({ item, delay, onGo }: { item: NavEntry; delay: number; onGo: (href: string) => void }) {
  const [hov, setHov] = useState(false);
  const { label, Icon, href, active, gold } = item;
  return (
    <motion.button type="button" onClick={() => onGo(href)}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.36, ease: "easeOut" }}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        borderRadius: 12, padding: "8px 10px", textAlign: "left", cursor: "pointer",
        background: active ? "rgba(212,175,55,0.10)" : hov ? "rgba(255,255,255,0.05)" : "transparent",
        border: active ? "1px solid rgba(212,175,55,0.38)" : "1px solid transparent",
        borderLeft: active ? "3px solid #D4AF37" : hov ? "3px solid rgba(212,175,55,0.25)" : "3px solid transparent",
        transition: "all 0.18s ease",
      }}>
      <span style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: active || gold ? "rgba(212,175,55,0.14)" : hov ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)",
        color: active || gold ? "#F3C969" : hov ? "rgba(255,255,255,0.85)" : "rgba(191,199,213,0.55)",
        transition: "all 0.18s ease" }}>
        <Icon style={{ width: 13, height: 13 }} />
      </span>
      <span style={{ fontSize: 12.5, fontWeight: active ? 700 : 500,
        color: active ? "#F3C969" : hov ? "#fff" : "rgba(191,199,213,0.78)",
        transition: "color 0.18s ease" }}>
        {label}
      </span>
      {(active || hov) && (
        <ChevronRight style={{ width: 12, height: 12, marginLeft: "auto", color: "#D4AF37", opacity: 0.65 }} />
      )}
    </motion.button>
  );
}

/* ─── Layer chip ─────────────────────────────────────────────────── */

function LayerChip({ label, active, onToggle }: { label: string; active: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle}
      style={{
        fontSize: 11, fontWeight: 500, borderRadius: 100, padding: "4px 11px", cursor: "pointer",
        background: active ? "rgba(212,175,55,0.15)" : "rgba(255,255,255,0.05)",
        border: `1px solid ${active ? "rgba(212,175,55,0.50)" : "rgba(255,255,255,0.10)"}`,
        color: active ? "#F3C969" : "rgba(191,199,213,0.65)",
        transition: "all 0.18s ease",
      }}>
      {label}
    </button>
  );
}

/* ─── Journey Progress Bar ────────────────────────────────────────── */

function JourneyProgressBar({ steps }: { steps: typeof journeySteps }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.60, duration: 0.50 }}
      style={{ marginTop: 10, padding: "10px 16px",
        background: "rgba(17,24,39,0.55)", backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16,
        display: "flex", alignItems: "center", gap: 0 }}>
      {steps.map(({ label, done, Icon, n }, i) => {
        const active = !done && (i === 0 || steps[i - 1]?.done);
        return (
          <div key={label} style={{ display: "flex", alignItems: "center", flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, flex: 1, minWidth: 0 }}>
              {/* Node */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.65 + i * 0.08, duration: 0.35, ease: "backOut" }}
                style={{ position: "relative", width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: done ? "rgba(212,175,55,0.28)" : active ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.04)",
                  border: done ? "1.5px solid rgba(212,175,55,0.80)" : active ? "1.5px solid rgba(212,175,55,0.45)" : "1px solid rgba(255,255,255,0.10)",
                  boxShadow: done ? "0 0 10px rgba(212,175,55,0.38)" : active ? "0 0 14px rgba(212,175,55,0.22)" : "none" }}>
                {/* Pulse ring on active step */}
                {active && (
                  <div style={{ position: "absolute", inset: -5, borderRadius: "50%",
                    border: "1.5px solid rgba(212,175,55,0.45)" }}>
                    <motion.div style={{ position: "absolute", inset: 0, borderRadius: "50%",
                      border: "1.5px solid rgba(212,175,55,0.55)" }}
                      animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} />
                  </div>
                )}
                {done ? (
                  <motion.svg width="10" height="10" viewBox="0 0 12 12"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ delay: 0.70 + i * 0.08, duration: 0.4 }}>
                    <motion.path d="M2 6l3 3 5-5" stroke="#F3C969" strokeWidth="2.2"
                      fill="none" strokeLinecap="round"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                      transition={{ delay: 0.70 + i * 0.08, duration: 0.4, ease: "easeOut" }} />
                  </motion.svg>
                ) : (
                  <span style={{ fontSize: 8.5, fontWeight: 700,
                    color: active ? "#F3C969" : "rgba(191,199,213,0.30)" }}>{n}</span>
                )}
              </motion.div>
              <motion.span
                initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72 + i * 0.08, duration: 0.30 }}
                style={{ fontSize: 8.5, fontWeight: done || active ? 700 : 400, textAlign: "center", whiteSpace: "nowrap",
                  color: done ? "#F3C969" : active ? "rgba(255,255,255,0.85)" : "rgba(191,199,213,0.28)",
                  overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%", padding: "0 2px" }}>
                {label}
              </motion.span>
            </div>
            {/* Connector line — animates in from left */}
            {i < steps.length - 1 && (
              <div style={{ height: 1, flex: 0.7, minWidth: 6, margin: "-16px 1px 0",
                background: "rgba(255,255,255,0.06)", position: "relative", overflow: "hidden",
                borderRadius: 1 }}>
                {done && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.75 + i * 0.08, duration: 0.4, ease: "easeOut" }}
                    style={{ position: "absolute", inset: 0, transformOrigin: "left",
                      background: "linear-gradient(90deg, rgba(212,175,55,0.70), rgba(212,175,55,0.35))" }} />
                )}
              </div>
            )}
          </div>
        );
      })}
    </motion.div>
  );
}

/* ─── Right Panel ────────────────────────────────────────────────── */

interface QuickAction { label: string; Icon: LucideIcon; href: string; primary?: boolean; }
function RightPanel({ quickActions, onGo }: { quickActions: QuickAction[]; onGo: (href: string) => void }) {
  const [inspIdx, setInspIdx]   = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);

  useEffect(() => {
    if (!autoSpin) return;
    const t = setInterval(() => setInspIdx(i => (i + 1) % inspirational.length), 5000);
    return () => clearInterval(t);
  }, [autoSpin]);

  const rotate = () => {
    setAutoSpin(false);
    setInspIdx(i => (i + 1) % inspirational.length);
  };

  return (
    <motion.aside
      style={{ width: "22%", minWidth: 220, maxWidth: 290, padding: "24px 16px 20px",
        borderLeft: "1px solid rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: 14,
        overflowY: "auto", scrollbarWidth: "none" }}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.20, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>

      {/* ── Profile header ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24, duration: 0.50 }}
        style={{ borderRadius: 18, overflow: "hidden", position: "relative",
          background: "rgba(17,24,39,0.60)", backdropFilter: "blur(24px)",
          border: "1px solid rgba(212,175,55,0.20)" }}>
        {/* Hero gradient top stripe */}
        <div style={{ height: 52, background: "linear-gradient(135deg,rgba(212,175,55,0.22) 0%,rgba(212,175,55,0.06) 100%)",
          position: "relative" }}>
          <img src="/hero-makkah.png" alt=""
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover", opacity: 0.18, filter: "saturate(0.6)" }} />
        </div>
        {/* Avatar overlapping stripe */}
        <div style={{ padding: "0 14px 14px", marginTop: -22 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", border: "2.5px solid #D4AF37",
            background: "linear-gradient(135deg, rgba(212,175,55,0.35), rgba(212,175,55,0.12))",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 16px rgba(212,175,55,0.30)", marginBottom: 8 }}>
            <span style={{ fontSize: 18, lineHeight: 1 }}>👤</span>
          </div>
          <div style={{ fontSize: 11, color: "rgba(191,199,213,0.55)", marginBottom: 1 }}>
            Welcome back,
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", fontFamily: "'Playfair Display', serif",
            marginBottom: 10 }}>
            Mohamed Al-Rashid
          </div>
          {/* Countdown */}
          <div style={{ display: "flex", alignItems: "center", gap: 8,
            background: "rgba(212,175,55,0.10)", border: "1px solid rgba(212,175,55,0.28)",
            borderRadius: 12, padding: "7px 12px" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#F3C969", lineHeight: 1,
                fontFamily: "'Inter', sans-serif" }}>100</div>
              <div style={{ fontSize: 8.5, fontWeight: 600, color: "rgba(191,199,213,0.50)",
                letterSpacing: "0.10em", textTransform: "uppercase", marginTop: 2 }}>Days</div>
            </div>
            <div style={{ width: 1, height: 32, background: "rgba(212,175,55,0.25)" }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10.5, fontWeight: 600, color: "rgba(255,255,255,0.82)", lineHeight: 1.35 }}>
                Your pilgrimage begins
              </div>
              <div style={{ fontSize: 9.5, color: "rgba(212,175,55,0.75)", marginTop: 2 }}>
                Oct 15, 2026 · Makkah
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div>
        <SectionLabel>Quick Actions</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
          {quickActions.map((qa, i) => (
            <motion.button key={qa.label} type="button" onClick={() => onGo(qa.href)}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 + i * 0.04, duration: 0.35 }}
              whileHover={{ y: -2, scale: 1.02 }}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
                borderRadius: 14, padding: "10px 6px",
                background: qa.primary ? "rgba(212,175,55,0.16)" : "rgba(17,24,39,0.55)",
                border: `1px solid ${qa.primary ? "rgba(212,175,55,0.50)" : "rgba(255,255,255,0.07)"}`,
                cursor: "pointer", transition: "all 0.18s ease",
                boxShadow: qa.primary ? "0 0 18px rgba(212,175,55,0.20)" : "none",
              }}>
              <qa.Icon style={{ width: 16, height: 16, color: qa.primary ? "#F3C969" : "rgba(191,199,213,0.70)" }} />
              <span style={{ fontSize: 10.5, fontWeight: qa.primary ? 700 : 500,
                color: qa.primary ? "#F3C969" : "rgba(191,199,213,0.80)",
                textAlign: "center", lineHeight: 1.2 }}>
                {qa.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Journey Summary */}
      <div>
        <SectionLabel>Journey Summary</SectionLabel>
        <div style={{ marginTop: 8, borderRadius: 16, border: "1px solid rgba(255,255,255,0.07)",
          background: "rgba(17,24,39,0.55)", backdropFilter: "blur(20px)", overflow: "hidden" }}>
          {[
            { label: "Nationality", value: "🇬🇧 United Kingdom", status: undefined },
            { label: "Travel Dates", value: "Oct 15 — Oct 30",   status: undefined },
            { label: "Pilgrims",     value: "2 Adults",           status: undefined },
            { label: "Budget",       value: "£8,500 total",       status: undefined },
            { label: "Package",      value: "Premium Umrah",       status: undefined },
            { label: "Status",       value: "Planning",            status: "planning" },
          ].map(({ label, value, status }, i) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "8px 12px", borderBottom: i < 5 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
              <span style={{ fontSize: 10.5, color: "rgba(191,199,213,0.50)" }}>{label}</span>
              {status === "planning" ? (
                <span style={{ fontSize: 10, fontWeight: 700, borderRadius: 100,
                  padding: "2px 10px", background: "rgba(212,175,55,0.15)",
                  border: "1px solid rgba(212,175,55,0.40)", color: "#F3C969" }}>
                  {value}
                </span>
              ) : (
                <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{value}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Inspirational Card */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <SectionLabel>Inspiration</SectionLabel>
          <button type="button" onClick={rotate}
            style={{ fontSize: 10, color: "rgba(212,175,55,0.70)", background: "none",
              border: "1px solid rgba(212,175,55,0.28)", borderRadius: 100, padding: "3px 10px",
              cursor: "pointer", transition: "all 0.18s ease" }}>
            Rotate ↻
          </button>
        </div>
        <div style={{ position: "relative", overflow: "hidden", borderRadius: 16,
          border: "1px solid rgba(212,175,55,0.22)",
          background: "rgba(17,24,39,0.65)", backdropFilter: "blur(20px)", minHeight: 120 }}>
          <AnimatePresence mode="wait">
            <motion.div key={inspIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45 }}
              style={{ padding: "14px 14px 12px" }}>
              <span style={{ display: "inline-block", marginBottom: 8, fontSize: 9, fontWeight: 700,
                letterSpacing: "0.20em", textTransform: "uppercase",
                color: "rgba(212,175,55,0.75)", borderRadius: 100,
                padding: "2px 9px", background: "rgba(212,175,55,0.10)",
                border: "1px solid rgba(212,175,55,0.22)" }}>
                {inspirational[inspIdx].type}
              </span>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 12.5,
                color: "rgba(255,255,255,0.90)", lineHeight: 1.55, margin: "0 0 8px" }}>
                "{inspirational[inspIdx].text}"
              </p>
              <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(212,175,55,0.65)",
                letterSpacing: "0.15em", textTransform: "uppercase" }}>
                {inspirational[inspIdx].ref}
              </span>
            </motion.div>
          </AnimatePresence>
          {/* dot indicators */}
          <div style={{ display: "flex", gap: 5, justifyContent: "center", padding: "0 14px 10px" }}>
            {inspirational.map((_, i) => (
              <button key={i} type="button" onClick={() => { setAutoSpin(false); setInspIdx(i); }}
                style={{ width: i === inspIdx ? 18 : 5, height: 5, borderRadius: 3, border: "none", cursor: "pointer",
                  background: i === inspIdx ? "#D4AF37" : "rgba(255,255,255,0.18)",
                  transition: "all 0.25s ease" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Weather */}
      <div>
        <SectionLabel>Weather</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
          {[
            { city: "Makkah",  icon: Sun,  temp: 38, desc: "Sunny",   humidity: 24 },
            { city: "Madinah", icon: Moon, temp: 34, desc: "Clear",   humidity: 20 },
          ].map(({ city, icon: Icon, temp, desc, humidity }) => (
            <div key={city} style={{ borderRadius: 14, padding: "10px 12px",
              background: "rgba(17,24,39,0.55)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <Icon style={{ width: 14, height: 14, color: "#D4AF37" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{temp}°C</span>
              </div>
              <div style={{ fontSize: 10, color: "rgba(191,199,213,0.65)" }}>{city}</div>
              <div style={{ fontSize: 9.5, color: "rgba(191,199,213,0.40)", marginTop: 2 }}>
                {desc} · {humidity}% hum
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Currency */}
      <div>
        <SectionLabel>Currency</SectionLabel>
        <div style={{ marginTop: 8, borderRadius: 14, padding: "10px 14px",
          background: "rgba(17,24,39,0.55)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 11, color: "rgba(191,199,213,0.60)" }}>1 GBP</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#F3C969" }}>= 4.74 SAR</span>
          </div>
          {[
            { from: "USD", rate: "3.75" },
            { from: "EUR", rate: "4.12" },
            { from: "AED", rate: "1.02" },
          ].map(({ from, rate }) => (
            <div key={from} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0",
              borderTop: "1px solid rgba(255,255,255,0.04)" }}>
              <span style={{ fontSize: 10.5, color: "rgba(191,199,213,0.45)" }}>1 {from}</span>
              <span style={{ fontSize: 10.5, fontWeight: 600, color: "rgba(255,255,255,0.70)" }}>
                {rate} SAR
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Download app CTA */}
      <motion.button type="button" whileHover={{ scale: 1.02 }} onClick={() => onGo("/")}
        style={{ width: "100%", borderRadius: 14, padding: "11px 16px", cursor: "pointer",
          background: "linear-gradient(135deg,rgba(212,175,55,0.18),rgba(212,175,55,0.08))",
          border: "1px solid rgba(212,175,55,0.38)",
          display: "flex", alignItems: "center", gap: 10 }}>
        <Smartphone style={{ width: 20, height: 20, color: "#F3C969", flexShrink: 0 }} />
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#F3C969" }}>Download UGO App</div>
          <div style={{ fontSize: 10, color: "rgba(191,199,213,0.55)" }}>Your journey, in your hands</div>
        </div>
      </motion.button>
    </motion.aside>
  );
}

/* ─── helpers ────────────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ display: "block", fontSize: 10, fontWeight: 600, letterSpacing: "0.22em",
      color: "rgba(191,199,213,0.45)", textTransform: "uppercase" }}>
      {children}
    </span>
  );
}

function LandmarkCard({
  lm, index, hovered, onHover, onLeave, onGo,
}: {
  lm: Landmark; index: number; hovered: boolean;
  onHover: () => void; onLeave: () => void; onGo: (href: string) => void;
}) {
  const { Icon } = lm;
  const leftPct  = `${(lm.vx / VBW) * 100}%`;
  const topPct   = `${(lm.vy / VBH) * 100}%`;

  return (
    <motion.button type="button" onClick={() => onGo(lm.href)}
      onHoverStart={onHover} onHoverEnd={onLeave}
      className="group absolute z-10 text-left overflow-hidden"
      style={{
        left: leftPct, top: topPct,
        transform: lm.cardAbove ? "translate(10px, calc(-100% - 8px))" : "translate(10px, 6px)",
        width: hovered ? 196 : 158,
        borderRadius: 16,
        background: hovered ? "rgba(8,16,30,0.97)" : "rgba(10,20,34,0.88)",
        backdropFilter: "blur(28px)",
        border: hovered ? "1px solid rgba(212,175,55,0.65)" : "1px solid rgba(212,175,55,0.28)",
        boxShadow: hovered
          ? "0 0 40px rgba(212,175,55,0.22), 0 10px 32px rgba(0,0,0,0.55)"
          : "0 4px 18px rgba(0,0,0,0.35)",
        transition: "width 0.3s ease, background 0.25s ease, border-color 0.25s ease, box-shadow 0.3s ease",
      }}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: hovered ? 1.04 : 1, y: hovered ? -4 : 0 }}
      transition={{
        opacity: { delay: 0.50 + index * 0.08, duration: 0.38 },
        scale:   { duration: 0.24, ease: "easeOut" },
        y:       { duration: 0.24, ease: "easeOut" },
      }}>

      {/* Thumbnail image — only shows on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 84, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            style={{ position: "relative", overflow: "hidden", borderRadius: "16px 16px 0 0" }}>
            <img src={lm.image} alt={lm.title}
              style={{ width: "100%", height: "100%", objectFit: "cover",
                filter: "brightness(0.72) saturate(1.1)" }} />
            <div style={{ position: "absolute", inset: 0,
              background: "linear-gradient(180deg, transparent 40%, rgba(8,16,30,0.92) 100%)" }} />
            {/* Hotel count badge */}
            <div style={{ position: "absolute", bottom: 7, right: 9, display: "flex", alignItems: "center",
              gap: 4, background: "rgba(212,175,55,0.18)", backdropFilter: "blur(12px)",
              border: "1px solid rgba(212,175,55,0.45)", borderRadius: 100, padding: "2px 8px" }}>
              <span style={{ fontSize: 8.5, fontWeight: 700, color: "#F3C969" }}>
                ★ {lm.hotelCount} Hotels
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom bar: icon + text */}
      <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 12px 9px 16px",
        position: "relative" }}>
        {/* Pin dot */}
        <div style={{ position: "absolute", left: -5, top: "50%", transform: "translateY(-50%)",
          width: 13, height: 13, borderRadius: "50%",
          background: "rgba(10,20,34,0.95)", border: "2px solid #D4AF37",
          boxShadow: hovered ? "0 0 10px rgba(212,175,55,0.65)" : "none", transition: "box-shadow 0.25s ease" }}>
          <div style={{ position: "absolute", inset: 3, borderRadius: "50%", background: "#F3C969" }} />
        </div>

        {/* Icon */}
        <span style={{ width: 30, height: 30, borderRadius: 9, flexShrink: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          background: hovered ? "rgba(212,175,55,0.24)" : "rgba(212,175,55,0.13)", color: "#F3C969",
          transition: "background 0.25s ease" }}>
          <Icon className="h-4 w-4" />
        </span>

        <span style={{ display: "flex", flexDirection: "column", minWidth: 0, flex: 1 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{lm.title}</span>
          <span style={{ fontSize: 10, color: "rgba(191,199,213,0.62)", whiteSpace: "nowrap",
            overflow: "hidden", textOverflow: "ellipsis" }}>{lm.sub}</span>
        </span>

        <ChevronRight style={{ width: 13, height: 13, flexShrink: 0,
          color: "#D4AF37", opacity: hovered ? 0.80 : 0, transition: "opacity 0.2s ease" }} />
      </div>
    </motion.button>
  );
}
