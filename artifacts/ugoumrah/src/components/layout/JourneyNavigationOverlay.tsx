import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "wouter";
import {
  X,
  Plane,
  FileCheck,
  Home,
  TreePalm,
  Compass,
  CalendarCheck,
  Heart,
  FileText,
  Settings,
  LifeBuoy,
  Sparkles,
  Download,
  Shield,
  Users,
  Lock,
  Accessibility,
  Globe,
  ChevronDown,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

/* ─────────────────────────── custom glyphs ─────────────────────────── */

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

/* ─────────────────────────── data types ─────────────────────────── */

type AnyIcon = LucideIcon | (({ className }: { className?: string }) => React.JSX.Element);

interface NavEntry {
  label: string;
  desc: string;
  Icon: LucideIcon;
  href: string;
  active?: boolean;
}

/* ─────────────────────────── navigation data ─────────────────────────── */

const journeyNav: NavEntry[] = [
  { label: "Journey Planner", desc: "Plan your sacred journey", Icon: Compass, href: "/packages", active: true },
  { label: "My Bookings", desc: "Manage your trips", Icon: CalendarCheck, href: "/dashboard" },
  { label: "Saved Trips", desc: "Your favourite journeys", Icon: Heart, href: "/dashboard" },
  { label: "Travel Documents", desc: "Visa, tickets & more", Icon: FileText, href: "/visa" },
  { label: "Preferences", desc: "Your travel settings", Icon: Settings, href: "/dashboard" },
  { label: "Help & Support", desc: "We are here to help", Icon: LifeBuoy, href: "/ai-concierge" },
];

const quickActions: NavEntry[] = [
  { label: "Ask AI Concierge", desc: "Get instant guidance", Icon: Sparkles, href: "/ai-concierge" },
  { label: "Download App", desc: "Your journey, in hand", Icon: Download, href: "/" },
];

const journeySteps: { n: number; label: string; sub: string; Icon: AnyIcon }[] = [
  { n: 1, label: "Home Country", sub: "Where it begins", Icon: Home },
  { n: 2, label: "Visa & Entry", sub: "Documentation", Icon: FileCheck },
  { n: 3, label: "Your Flight", sub: "Travel day", Icon: Plane },
  { n: 4, label: "Makkah", sub: "The Holy Sanctuary", Icon: KaabaIcon },
  { n: 5, label: "Madinah", sub: "City of the Prophet", Icon: MosqueIcon },
  { n: 6, label: "Explore Saudi", sub: "Culture & heritage", Icon: TreePalm },
  { n: 7, label: "Return Home", sub: "A heart full of grace", Icon: Home },
];

const trustBadges = [
  { Icon: Heart, label: "With Care" },
  { Icon: Shield, label: "Trusted" },
  { Icon: Users, label: "Expert Guides" },
  { Icon: Lock, label: "Secure" },
  { Icon: Accessibility, label: "Accessible" },
];

/* ─────────────────────────── map constants ─────────────────────────── */

const VBW = 1000;
const VBH = 600;

/*
  Realistic, simplified Saudi Arabia border polygon (clockwise from NW).
  Lon bbox: 36.5–56E → x = (lon-36.5)/19.5*1000
  Lat bbox: 15.5–32.3N → y = (32.3-lat)/16.8*600

  Key corners checked:
    Gulf of Aqaba/Tabuk NW   (36.6E, 29.4N) → (5, 103) … padded to (80, 68)
    Jordan border N          (38E, 32.2N) → (77, 4)  … (175, 12)
    Iraq border              (42E, 30.8N) → (282, 53)
    Iraq/Kuwait N            (46.5E, 29.1N) → (513, 114)
    Gulf coast (Jubail)      (49.9E, 26.6N) → (684, 204)
    Qatar area               (50.8E, 25.5N) → (631, 245) … (755, 245)
    UAE border               (55.5E, 23.5N) → (872, 317)
    Oman border              (55.6E, 20.5N) → (877, 424)
    Yemen SE                 (52E, 17.5N) → (795, 524)
    Yemen border             (45E, 15.5N) → (436, 596) … clamped
    Jizan / Red Sea SW       (42.5E, 17N)  → (308, 542)
    Red Sea mid (Yanbu)      (38E, 24N)   → (77, 294)
    Red Sea N (Al Wajh)      (37.1E, 26.7N) → (31, 202)
*/
const SA_OUTLINE =
  "M 80 68 L 178 12 L 296 14 L 405 36 L 512 52 L 582 86 " +
  "L 655 128 L 728 186 L 758 248 L 790 292 L 862 330 " +
  "L 832 428 L 750 496 L 605 548 L 456 568 L 334 556 " +
  "L 234 524 L 174 465 L 133 375 L 100 284 L 82 196 Z";

/* Geographic landmark pins shown as glass cards */
interface Landmark {
  id: string;
  title: string;
  sub: string;
  vx: number;
  vy: number;
  href: string;
  Icon: AnyIcon;
  cardAbove?: boolean;
}

const landmarks: Landmark[] = [
  { id: "makkah",  title: "Makkah",  sub: "The Holy Sanctuary",    vx: 186, vy: 452, href: "/makkah",  Icon: KaabaIcon },
  { id: "madinah", title: "Madinah", sub: "City of the Prophet",   vx: 164, vy: 306, href: "/madinah", Icon: MosqueIcon },
  { id: "alula",   title: "AlUla",   sub: "Ancient Heritage",      vx: 112, vy: 226, href: "/tours",   Icon: TreePalm, cardAbove: true },
];

/* Smaller city dots (no glass card, purely decorative) */
const bgCities = [
  { name: "Riyadh",  vx: 554, vy: 310, major: true  },
  { name: "Dammam",  vx: 730, vy: 220, major: false },
  { name: "Tabuk",   vx: 106, vy: 166, major: false },
  { name: "Abha",    vx: 218, vy: 504, major: false },
  { name: "Hail",    vx: 472, vy: 200, major: false },
  { name: "Buraydah",vx: 520, vy: 270, major: false },
];

/* Ambient city-light dots (tiny twinkling clusters) */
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
];

/* Pilgrimage route: Makkah → Madinah → AlUla (Apple Maps style, going north) */
const ROUTE = "M 186 452 C 184 410, 178 360, 164 306 C 156 264, 140 244, 112 226";

/* ─────────────────────────── main component ─────────────────────────── */

interface Props {
  open: boolean;
  onClose: () => void;
}

export function JourneyNavigationOverlay({ open, onClose }: Props) {
  const [, navigate] = useLocation();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [hoveredLandmark, setHoveredLandmark] = useState<string | null>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1.5 + Math.random() * 2.5,
        dur: 9 + Math.random() * 10,
        delay: Math.random() * 6,
        drift: 14 + Math.random() * 24,
      })),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  const go = (href: string) => {
    onClose();
    if (href) navigate(href);
  };

  const overlay = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="journey-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Journey navigation"
          className="fixed inset-0 z-[9999] overflow-y-auto"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              "radial-gradient(120% 90% at 78% 12%, #10233a 0%, #0b1826 42%, #08131f 100%)",
          }}
        >
          {/* Ambient gold radial glows */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(38% 42% at 28% 62%, rgba(212,175,55,0.08) 0%, transparent 70%)," +
                "radial-gradient(28% 36% at 68% 28%, rgba(212,175,55,0.05) 0%, transparent 70%)",
            }}
          />

          {/* Gold dust particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((p) => (
              <motion.span
                key={p.id}
                className="absolute rounded-full"
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: p.size,
                  height: p.size,
                  background: "rgba(243,201,105,0.50)",
                  boxShadow: "0 0 6px rgba(243,201,105,0.50)",
                }}
                animate={{ y: [0, -p.drift, 0], opacity: [0.15, 0.55, 0.15] }}
                transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>

          {/* ═══ Three-column grid ═══ */}
          <div className="relative mx-auto flex min-h-full w-full max-w-[1800px] gap-8 px-8 py-8 lg:gap-10 lg:px-12 lg:py-10">

            {/* ══════════ LEFT PANEL ══════════ */}
            <motion.aside
              className="flex w-[22%] shrink-0 flex-col gap-5"
              initial={{ opacity: 0, x: -22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Logo */}
              <div className="flex flex-col gap-1">
                <img
                  src="/logo.png"
                  alt="UGO Umrah"
                  className="h-[38px] w-auto object-contain object-left"
                  style={{ filter: "brightness(1.08) drop-shadow(0 0 8px rgba(212,175,55,0.30))" }}
                />
                <span
                  className="text-[7px] font-light uppercase"
                  style={{ color: "rgba(212,175,55,0.60)", letterSpacing: "0.32em" }}
                >
                  Beyond Journey, With Care
                </span>
              </div>

              <SectionLabel>My Journey</SectionLabel>

              {/* Nav items — more breathing room */}
              <div className="flex flex-col gap-2.5">
                {journeyNav.map((item, i) => (
                  <NavCard key={item.label} item={item} index={i} onGo={go} />
                ))}
              </div>

              {/* Photo quote card — taller, larger image */}
              <motion.div
                className="relative mt-auto overflow-hidden rounded-[20px]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.55 }}
                style={{ border: "1px solid rgba(212,175,55,0.22)" }}
              >
                <img
                  src="/hero-makkah.png"
                  alt="Makkah"
                  className="h-[170px] w-full object-cover"
                  style={{ filter: "brightness(0.52)" }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 22%, rgba(8,19,31,0.94) 100%)" }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p
                    className="text-[13.5px] leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif", color: "rgba(255,255,255,0.93)" }}
                  >
                    Every step, a reward.
                    <br />
                    Every intention, accepted.
                  </p>
                  <span
                    className="mt-2 block text-[9.5px] font-semibold uppercase"
                    style={{ color: "rgba(212,175,55,0.75)", letterSpacing: "0.2em" }}
                  >
                    Quran 2:186
                  </span>
                </div>
              </motion.div>
            </motion.aside>

            {/* ══════════ CENTER PANEL ══════════ */}
            <div className="relative flex min-w-0 flex-1 flex-col">
              {/* EN + Close controls */}
              <div className="absolute right-0 top-0 z-20 flex items-center gap-3">
                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors hover:bg-white/10"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    color: "rgba(255,255,255,0.82)",
                  }}
                >
                  <Globe className="h-3.5 w-3.5 opacity-70" />
                  EN
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </button>
                <motion.button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close journey navigation"
                  onClick={onClose}
                  whileHover={{ rotate: 90, scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{
                    border: "1.5px solid rgba(212,175,55,0.55)",
                    background: "rgba(212,175,55,0.06)",
                    color: "#F3C969",
                  }}
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              {/* Heading */}
              <motion.div
                className="max-w-[520px] pr-28"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  className="text-[11px] font-semibold uppercase"
                  style={{ color: "rgba(212,175,55,0.85)", letterSpacing: "0.28em" }}
                >
                  Bismillah, Let's Begin Your
                </span>
                <h1
                  className="mt-2 leading-[0.95]"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(38px, 4.8vw, 64px)",
                    color: "#fff",
                    fontWeight: 500,
                  }}
                >
                  Sacred <span style={{ color: "#D4AF37" }}>Journey</span>
                </h1>
                <p className="mt-2.5 text-[14px] leading-relaxed" style={{ color: "rgba(191,199,213,0.80)" }}>
                  From the moment you plan to the moment you return, we are with you every sacred step of the way.
                </p>
              </motion.div>

              {/* ── Saudi Arabia map ── */}
              <motion.div
                className="relative mt-5 w-full"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.34, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Aspect-ratio inner wrapper — pins align to this */}
                <div className="relative w-full" style={{ aspectRatio: `${VBW}/${VBH}` }}>
                  <svg
                    viewBox={`0 0 ${VBW} ${VBH}`}
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      {/* Land fill */}
                      <radialGradient id="jno-land" cx="48%" cy="42%" r="66%">
                        <stop offset="0%" stopColor="#122840" />
                        <stop offset="100%" stopColor="#0a1824" />
                      </radialGradient>

                      {/* Empty Quarter — warm sandy tint (SE) */}
                      <radialGradient id="jno-eq" cx="70%" cy="80%" r="40%">
                        <stop offset="0%" stopColor="#1e1508" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                      </radialGradient>

                      {/* Hejaz mountains — darker shadow along W coast */}
                      <linearGradient id="jno-hejaz" x1="0%" y1="0%" x2="26%" y2="0%">
                        <stop offset="0%" stopColor="#08111e" stopOpacity="0.70" />
                        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                      </linearGradient>

                      {/* Red Sea strip (left of border) */}
                      <linearGradient id="jno-redsea" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#061628" />
                        <stop offset="80%" stopColor="#07192e" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                      </linearGradient>

                      {/* Route gradient (bottom-gold → top-bright) */}
                      <linearGradient id="jno-route" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#F3C969" />
                        <stop offset="100%" stopColor="#ffe19a" />
                      </linearGradient>

                      {/* Route glow (fat blurred copy) */}
                      <filter id="jno-routeglow" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="10" />
                      </filter>

                      {/* Subtle desert-noise texture */}
                      <filter id="jno-desert">
                        <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" result="noise" seed="11" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 0 0.04  0 0 0 0.10 0"
                          in="noise"
                          result="tex"
                        />
                        <feComposite in="tex" in2="SourceGraphic" operator="arithmetic" k1="0" k2="1" k3="0.25" k4="0" />
                      </filter>

                      {/* Clip to SA shape */}
                      <clipPath id="jno-clip">
                        <path d={SA_OUTLINE} />
                      </clipPath>

                      {/* Pin glow radial */}
                      <radialGradient id="jno-pinglow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#F3C969" stopOpacity="0.60" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Red Sea (left strip, outside border) */}
                    <rect x="0" y="0" width="92" height={VBH} fill="url(#jno-redsea)" opacity="0.85" />
                    <line x1="82" y1="68" x2="82" y2={VBH} stroke="rgba(30,80,140,0.30)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

                    {/* Country landmass */}
                    <path d={SA_OUTLINE} fill="url(#jno-land)" />

                    {/* Desert noise texture */}
                    <path d={SA_OUTLINE} fill="rgba(212,175,55,0.028)" filter="url(#jno-desert)" />

                    {/* Hejaz mountain shadow (W coast strip, clipped to SA) */}
                    <rect x="0" y="0" width={VBW} height={VBH} fill="url(#jno-hejaz)" clipPath="url(#jno-clip)" />

                    {/* Empty Quarter warm overlay */}
                    <rect x="0" y="0" width={VBW} height={VBH} fill="url(#jno-eq)" clipPath="url(#jno-clip)" />

                    {/* Country border */}
                    <path
                      d={SA_OUTLINE}
                      fill="none"
                      stroke="rgba(212,175,55,0.42)"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />

                    {/* Country name watermark */}
                    <text
                      x={520}
                      y={314}
                      textAnchor="middle"
                      fontSize="15"
                      fill="rgba(191,199,213,0.13)"
                      style={{ letterSpacing: "14px", fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
                    >
                      SAUDI ARABIA
                    </text>

                    {/* Ambient city lights (twinkling dots) */}
                    {cityLights.map(([cx, cy], i) => (
                      <motion.circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r={1.7}
                        fill="rgba(243,201,105,0.85)"
                        animate={{ opacity: [0.18, 0.82, 0.18] }}
                        transition={{ duration: 3 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.36, ease: "easeInOut" }}
                      />
                    ))}

                    {/* Background city labels */}
                    {bgCities.map((c) => (
                      <g key={c.name}>
                        <circle cx={c.vx} cy={c.vy} r={c.major ? 5.5 : 3.5} fill="rgba(212,175,55,0.20)" />
                        <circle cx={c.vx} cy={c.vy} r={c.major ? 3 : 2} fill="rgba(243,201,105,0.75)" />
                        {c.major && (
                          <circle cx={c.vx} cy={c.vy} r={10} fill="rgba(212,175,55,0.07)" />
                        )}
                        <text
                          x={c.vx + (c.major ? 10 : 7)}
                          y={c.vy + 4}
                          fontSize={c.major ? "13" : "10"}
                          fill={c.major ? "rgba(191,199,213,0.45)" : "rgba(191,199,213,0.28)"}
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {c.name}
                        </text>
                      </g>
                    ))}

                    {/* Route glow (fat, blurred — Apple Maps halo effect) */}
                    <path
                      d={ROUTE}
                      fill="none"
                      stroke="rgba(212,175,55,0.30)"
                      strokeWidth="14"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      filter="url(#jno-routeglow)"
                    />

                    {/* Route (animated draw — dashed gold line) */}
                    <motion.path
                      d={ROUTE}
                      fill="none"
                      stroke="url(#jno-route)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeDasharray="7 5"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.65, duration: 2.2, ease: "easeInOut" }}
                    />

                    {/* Landmark pulse halos */}
                    {landmarks.map((lm) => {
                      const isH = hoveredLandmark === lm.id;
                      return (
                        <g key={`halo-${lm.id}`}>
                          {/* Outer pulse ring */}
                          <circle cx={lm.vx} cy={lm.vy} r="18" fill="none" stroke="#D4AF37" strokeWidth="1">
                            <animate attributeName="r" values="12;24;12" dur="2.4s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.6;0;0.6" dur="2.4s" repeatCount="indefinite" />
                          </circle>
                          {/* Glow halo */}
                          <circle
                            cx={lm.vx}
                            cy={lm.vy}
                            r={isH ? 28 : 18}
                            fill="url(#jno-pinglow)"
                            opacity={isH ? 0.80 : 0.45}
                            style={{ transition: "all 0.28s ease" }}
                          />
                          {/* Pin dot */}
                          <circle cx={lm.vx} cy={lm.vy} r={4.5} fill="#F3C969" />
                          <circle cx={lm.vx} cy={lm.vy} r={2.5} fill="#fffbe6" />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Landmark glass cards — positioned over map */}
                  {landmarks.map((lm, i) => (
                    <LandmarkCard
                      key={lm.id}
                      lm={lm}
                      index={i}
                      hovered={hoveredLandmark === lm.id}
                      onHover={() => setHoveredLandmark(lm.id)}
                      onLeave={() => setHoveredLandmark(null)}
                      onGo={go}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Bottom: trust badges + Quran quote */}
              <div className="mt-5 flex flex-col gap-3 lg:flex-row">
                <motion.div
                  className="flex flex-1 items-center justify-between gap-3 rounded-[22px] px-6 py-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.72, duration: 0.55 }}
                  style={{
                    background: "rgba(17,24,39,0.55)",
                    backdropFilter: "blur(28px)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {trustBadges.map(({ Icon, label }) => (
                    <div key={label} className="flex flex-col items-center gap-1.5">
                      <Icon className="h-4 w-4" style={{ color: "#D4AF37" }} />
                      <span className="text-[11px] font-semibold text-white">{label}</span>
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  className="relative flex w-full items-center gap-4 overflow-hidden rounded-[22px] px-5 py-4 lg:w-[40%]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.80, duration: 0.55 }}
                  style={{
                    background: "rgba(17,24,39,0.55)",
                    backdropFilter: "blur(28px)",
                    border: "1px solid rgba(212,175,55,0.28)",
                  }}
                >
                  <div className="flex flex-col">
                    <span
                      className="text-[24px] leading-none"
                      style={{ color: "rgba(212,175,55,0.5)", fontFamily: "'Playfair Display', serif" }}
                    >
                      "
                    </span>
                    <p
                      className="text-[12.5px] leading-relaxed"
                      style={{ color: "rgba(255,255,255,0.9)", fontFamily: "'Playfair Display', serif" }}
                    >
                      And proclaim to the people the Hajj; they will come to you on foot and on every lean camel.
                    </p>
                    <span
                      className="mt-2 text-[10px] font-semibold uppercase"
                      style={{ color: "rgba(212,175,55,0.85)", letterSpacing: "0.2em" }}
                    >
                      Quran 22:27
                    </span>
                  </div>
                  <div
                    className="relative h-[82px] w-[82px] shrink-0 overflow-hidden rounded-[14px]"
                    style={{ border: "1px solid rgba(212,175,55,0.32)" }}
                  >
                    <img src="/hero-makkah.png" alt="" className="h-full w-full object-cover" style={{ filter: "brightness(0.88)" }} />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* ══════════ RIGHT PANEL ══════════ */}
            <motion.aside
              className="hidden w-[21%] shrink-0 flex-col gap-5 lg:flex"
              initial={{ opacity: 0, x: 22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel>Quick Actions</SectionLabel>
              <div className="flex flex-col gap-2.5">
                {quickActions.map((item, i) => (
                  <NavCard key={item.label} item={item} index={i} onGo={go} gold />
                ))}
              </div>

              <SectionLabel>Your Pilgrimage</SectionLabel>

              {/* Journey steps timeline */}
              <div className="relative flex flex-col">
                {/* Vertical connector */}
                <div
                  className="absolute left-[18px] top-6 z-0"
                  style={{
                    width: "1px",
                    bottom: "28px",
                    background: "linear-gradient(180deg, rgba(212,175,55,0.55) 0%, rgba(212,175,55,0.06) 100%)",
                  }}
                />
                {journeySteps.map(({ n, label, sub, Icon }, i) => {
                  const active = n <= 3;
                  const highlight = n === 4;
                  return (
                    <motion.div
                      key={label}
                      className="relative z-10 flex items-start gap-3.5 py-2.5"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.38 + i * 0.055, duration: 0.4, ease: "easeOut" }}
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                        style={{
                          background: highlight
                            ? "rgba(212,175,55,0.22)"
                            : active
                              ? "rgba(212,175,55,0.12)"
                              : "rgba(17,24,39,0.70)",
                          border: highlight || active
                            ? "1.5px solid rgba(212,175,55,0.55)"
                            : "1px solid rgba(255,255,255,0.10)",
                          color: highlight || active ? "#F3C969" : "rgba(191,199,213,0.45)",
                        }}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex flex-col pt-1">
                        <span
                          className="text-[12.5px] font-semibold"
                          style={{ color: highlight || active ? "rgba(255,255,255,0.92)" : "rgba(191,199,213,0.48)" }}
                        >
                          {label}
                        </span>
                        <span className="text-[10.5px]" style={{ color: "rgba(191,199,213,0.36)" }}>
                          {sub}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(overlay, document.body);
}

/* ─────────────────────────── sub-components ─────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="text-[10px] font-semibold uppercase"
      style={{ color: "rgba(191,199,213,0.48)", letterSpacing: "0.22em" }}
    >
      {children}
    </span>
  );
}

function NavCard({
  item,
  index,
  onGo,
  gold = false,
}: {
  item: NavEntry;
  index: number;
  onGo: (href: string) => void;
  gold?: boolean;
}) {
  const { label, desc, Icon, href, active } = item;
  return (
    <motion.button
      type="button"
      onClick={() => onGo(href)}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.24 + index * 0.04, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      className="group flex items-center gap-3 rounded-[16px] px-4 py-3.5 text-left transition-all"
      style={{
        background: active
          ? "rgba(212,175,55,0.10)"
          : gold
            ? "rgba(212,175,55,0.07)"
            : "rgba(17,24,39,0.50)",
        backdropFilter: "blur(20px)",
        border: active
          ? "1px solid rgba(212,175,55,0.42)"
          : gold
            ? "1px solid rgba(212,175,55,0.24)"
            : "1px solid rgba(255,255,255,0.07)",
        borderLeft: active ? "3px solid #D4AF37" : undefined,
        boxShadow: active ? "0 0 22px rgba(212,175,55,0.16)" : "none",
      }}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] transition-all group-hover:scale-105"
        style={{
          background: active ? "rgba(212,175,55,0.16)" : gold ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.06)",
          color: "#F3C969",
        }}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex flex-col">
        <span
          className="text-[13px] font-semibold"
          style={{ color: active ? "#F3C969" : "rgba(255,255,255,0.9)" }}
        >
          {label}
        </span>
        <span className="text-[11px]" style={{ color: "rgba(191,199,213,0.60)" }}>
          {desc}
        </span>
      </span>
      <ChevronRight
        className="ml-auto h-4 w-4 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-60"
        style={{ color: "#D4AF37" }}
      />
    </motion.button>
  );
}

function LandmarkCard({
  lm,
  index,
  hovered,
  onHover,
  onLeave,
  onGo,
}: {
  lm: Landmark;
  index: number;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onGo: (href: string) => void;
}) {
  const { Icon } = lm;
  const leftPct = `${(lm.vx / VBW) * 100}%`;
  const topPct  = `${(lm.vy / VBH) * 100}%`;

  return (
    <motion.button
      type="button"
      onClick={() => onGo(lm.href)}
      onHoverStart={onHover}
      onHoverEnd={onLeave}
      className="group absolute z-10 flex items-center gap-2.5 rounded-[14px] px-3 py-2.5 text-left"
      style={{
        left: leftPct,
        top: topPct,
        transform: lm.cardAbove
          ? "translate(10px, calc(-100% - 10px))"
          : "translate(10px, 6px)",
        minWidth: "156px",
        background: hovered ? "rgba(212,175,55,0.16)" : "rgba(10,20,34,0.84)",
        backdropFilter: "blur(24px)",
        border: hovered ? "1px solid rgba(212,175,55,0.60)" : "1px solid rgba(212,175,55,0.30)",
        boxShadow: hovered
          ? "0 0 32px rgba(212,175,55,0.24), 0 8px 32px rgba(0,0,0,0.45)"
          : "0 4px 18px rgba(0,0,0,0.35)",
        transition: "background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
      }}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{
        opacity: 1,
        scale: hovered ? 1.05 : 1,
        y: hovered ? -3 : 0,
      }}
      transition={{
        opacity: { delay: 0.55 + index * 0.09, duration: 0.4 },
        scale: { duration: 0.22, ease: "easeOut" },
        y:     { duration: 0.22, ease: "easeOut" },
      }}
    >
      {/* Connector dot (sits at pin position) */}
      <div
        className="absolute h-3.5 w-3.5 rounded-full"
        style={{
          left: "-5px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(10,20,34,0.95)",
          border: "2px solid #D4AF37",
          boxShadow: hovered ? "0 0 8px rgba(212,175,55,0.55)" : "none",
          transition: "box-shadow 0.25s ease",
        }}
      >
        <div
          className="absolute inset-[3px] rounded-full"
          style={{ background: "#F3C969" }}
        />
      </div>

      {/* Icon badge */}
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]"
        style={{
          background: hovered ? "rgba(212,175,55,0.22)" : "rgba(212,175,55,0.13)",
          color: "#F3C969",
          transition: "background 0.25s ease",
        }}
      >
        <Icon className="h-4 w-4" />
      </span>

      {/* Text */}
      <span className="flex flex-col">
        <span className="text-[13px] font-semibold text-white">{lm.title}</span>
        <span className="text-[10.5px]" style={{ color: "rgba(191,199,213,0.65)" }}>
          {lm.sub}
        </span>
      </span>

      <ChevronRight
        className="ml-auto h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-70"
        style={{ color: "#D4AF37" }}
      />
    </motion.button>
  );
}
