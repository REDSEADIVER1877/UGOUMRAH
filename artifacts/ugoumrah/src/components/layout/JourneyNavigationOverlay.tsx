import { useEffect, useMemo, useRef } from "react";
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

/* ───────────────────────── custom glyphs ───────────────────────── */

function KaabaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M12 3 3 6.5v11L12 21l9-3.5v-11L12 3Z" fill="currentColor" opacity="0.9" />
      <path d="M3 9.4 12 12.9l9-3.5" stroke="#F3C969" strokeWidth="1.4" />
      <path d="M12 12.9V21" stroke="#F3C969" strokeWidth="0.9" opacity="0.5" />
    </svg>
  );
}

function MosqueIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12 3c2.2 1.6 3.4 3.3 3.4 5.1 0 1.3-1.1 2.4-3.4 2.4S8.6 9.4 8.6 8.1C8.6 6.3 9.8 4.6 12 3Z"
        fill="currentColor"
      />
      <path d="M5 21v-8.2c0-1.4 3.1-2.3 7-2.3s7 .9 7 2.3V21" fill="currentColor" opacity="0.92" />
      <path d="M4 21h16" stroke="#F3C969" strokeWidth="1.2" />
      <path d="M12 6.4V3" stroke="#F3C969" strokeWidth="0.9" />
    </svg>
  );
}

/* ───────────────────────── data ───────────────────────── */

interface NavEntry {
  label: string;
  desc: string;
  Icon: LucideIcon;
  href: string;
  active?: boolean;
}

const journeyNav: NavEntry[] = [
  { label: "Journey Planner", desc: "Plan your sacred journey", Icon: Compass, href: "/packages", active: true },
  { label: "My Bookings", desc: "Manage your trips", Icon: CalendarCheck, href: "/dashboard" },
  { label: "Saved Trips", desc: "Your favourite journeys", Icon: Heart, href: "/dashboard" },
  { label: "Travel Documents", desc: "Visa, tickets & more", Icon: FileText, href: "/visa" },
  { label: "Preferences", desc: "Your travel settings", Icon: Settings, href: "/dashboard" },
  { label: "Help & Support", desc: "We are here to help", Icon: LifeBuoy, href: "/ai-concierge" },
];

const quickActions: NavEntry[] = [
  { label: "Ask AI Concierge", desc: "Get instant help", Icon: Sparkles, href: "/ai-concierge" },
  { label: "Download App", desc: "Your journey in hand", Icon: Download, href: "/" },
];

type StopIcon = LucideIcon | (({ className }: { className?: string }) => React.JSX.Element);

interface Stop {
  n: number;
  title: string;
  sub: string;
  Icon: StopIcon;
  href: string;
  vx: number;
  vy: number;
  above?: boolean;
}

const stops: Stop[] = [
  { n: 1, title: "Home Country", sub: "Where your journey begins", Icon: Plane, href: "/", vx: 235, vy: 150 },
  { n: 2, title: "Visa & Entry", sub: "We guide you every step", Icon: FileCheck, href: "/visa", vx: 415, vy: 210 },
  { n: 3, title: "Flight", sub: "Find the best flights", Icon: Plane, href: "/packages", vx: 625, vy: 150 },
  { n: 4, title: "Makkah", sub: "The Blessed Sanctuary", Icon: KaabaIcon, href: "/makkah", vx: 300, vy: 370 },
  { n: 5, title: "Madinah", sub: "City of the Prophet", Icon: MosqueIcon, href: "/madinah", vx: 505, vy: 410 },
  { n: 6, title: "Explore Saudi", sub: "Culture & heritage", Icon: TreePalm, href: "/tours", vx: 750, vy: 345 },
  { n: 7, title: "Return Home", sub: "A heart full of memories", Icon: Home, href: "/packages", vx: 620, vy: 510, above: true },
];

const trustBadges = [
  { Icon: Heart, title: "With Care", sub: "24/7 support for peace of mind" },
  { Icon: Shield, title: "Trusted", sub: "Licensed, certified & protected" },
  { Icon: Users, title: "Expert Guides", sub: "Spiritual & professional guidance" },
  { Icon: Lock, title: "Secure Payments", sub: "Safe, flexible & trusted" },
  { Icon: Accessibility, title: "Accessible for All", sub: "Everyone can perform Umrah" },
];

/* faint background city lights, in viewBox coords */
const cityLights = [
  [180, 120], [280, 95], [360, 140], [470, 110], [560, 170], [640, 230],
  [700, 300], [330, 250], [420, 300], [520, 260], [600, 350], [690, 400],
  [250, 320], [380, 420], [470, 470], [560, 450], [300, 440], [660, 480],
  [200, 200], [740, 260], [430, 180], [540, 340],
];

/* ───────────────────────── helpers ───────────────────────── */

function buildSmoothPath(pts: { vx: number; vy: number }[]) {
  const p = pts.map((pt) => [pt.vx, pt.vy] as [number, number]);
  if (p.length < 2) return "";
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

const VBW = 1000;
const VBH = 620;
const routePath = buildSmoothPath(stops);

const SA_OUTLINE =
  "M188 96 C 300 70, 400 62, 470 84 C 540 106, 600 120, 660 168 C 712 210, 742 258, 762 322 C 778 374, 760 430, 704 470 C 640 516, 560 542, 470 552 C 392 560, 336 520, 300 470 C 262 416, 240 372, 224 314 C 208 256, 190 208, 182 160 C 178 130, 180 110, 188 96 Z";

/* ───────────────────────── component ───────────────────────── */

interface Props {
  open: boolean;
  onClose: () => void;
}

export function JourneyNavigationOverlay({ open, onClose }: Props) {
  const [, navigate] = useLocation();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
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
          {/* ambient radial glows */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(40% 45% at 62% 46%, rgba(212,175,55,0.10) 0%, transparent 70%), radial-gradient(35% 40% at 22% 78%, rgba(212,175,55,0.05) 0%, transparent 70%)",
            }}
          />

          {/* particles */}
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
                  background: "rgba(243,201,105,0.55)",
                  boxShadow: "0 0 6px rgba(243,201,105,0.55)",
                }}
                animate={{ y: [0, -p.drift, 0], opacity: [0.15, 0.6, 0.15] }}
                transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>

          {/* content grid */}
          <div className="relative mx-auto flex min-h-full w-full max-w-[1800px] flex-col gap-8 px-6 py-8 lg:flex-row lg:gap-10 lg:px-12 lg:py-12">
            {/* ───────── LEFT PANEL ───────── */}
            <motion.aside
              className="flex w-full shrink-0 flex-col gap-6 lg:w-[24%]"
              initial={{ opacity: 0, x: -22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* logo */}
              <div className="flex flex-col gap-[3px]">
                <img
                  src="/logo.png"
                  alt="UGO Umrah"
                  className="h-[40px] w-auto object-contain object-left"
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
              <div className="flex flex-col gap-2">
                {journeyNav.map((item, i) => (
                  <NavCard key={item.label} item={item} index={i} onGo={go} />
                ))}
              </div>

              <SectionLabel>Quick Actions</SectionLabel>
              <div className="flex flex-col gap-2">
                {quickActions.map((item, i) => (
                  <NavCard key={item.label} item={item} index={journeyNav.length + i} onGo={go} />
                ))}
              </div>

              {/* photo quote card */}
              <motion.div
                className="relative mt-1 overflow-hidden rounded-[20px]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.55 }}
                style={{ border: "1px solid rgba(212,175,55,0.20)" }}
              >
                <img src="/hero-makkah.png" alt="" className="h-[128px] w-full object-cover" style={{ filter: "brightness(0.6)" }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 20%, rgba(8,19,31,0.9) 100%)" }} />
                <p
                  className="absolute inset-x-0 bottom-0 p-4 text-[13px] leading-snug"
                  style={{ fontFamily: "'Playfair Display', serif", color: "rgba(255,255,255,0.92)" }}
                >
                  Every step, a reward.
                  <br />
                  Every intention, accepted.
                </p>
              </motion.div>
            </motion.aside>

            {/* ───────── MAIN PANEL ───────── */}
            <div className="relative flex min-w-0 flex-1 flex-col">
              {/* top-right controls */}
              <div className="absolute right-0 top-0 z-20 flex items-center gap-3">
                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors hover:bg-white/10"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.82)" }}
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
                  style={{ border: "1.5px solid rgba(212,175,55,0.55)", background: "rgba(212,175,55,0.06)", color: "#F3C969" }}
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              {/* heading */}
              <motion.div
                className="max-w-[560px] pr-28"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-[12px] font-semibold uppercase" style={{ color: "rgba(212,175,55,0.85)", letterSpacing: "0.28em" }}>
                  Bismillah, Let's Begin Your
                </span>
                <h1
                  className="mt-2 leading-[0.98]"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(40px, 5vw, 68px)", color: "#fff", fontWeight: 500 }}
                >
                  Sacred <span style={{ color: "#D4AF37" }}>Journey</span>
                </h1>
                <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "rgba(191,199,213,0.85)" }}>
                  From the moment you plan to the moment you return home, we are with you every sacred step of the way.
                </p>
              </motion.div>

              {/* map */}
              <motion.div
                className="relative mt-5 h-[clamp(300px,44vh,490px)] w-full"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.34, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* map svg — stretches to fill; strokes stay uniform */}
                <svg viewBox={`0 0 ${VBW} ${VBH}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                  <defs>
                    <radialGradient id="landGrad" cx="50%" cy="42%" r="70%">
                      <stop offset="0%" stopColor="#12283f" />
                      <stop offset="100%" stopColor="#0a1826" />
                    </radialGradient>
                    <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F3C969" />
                      <stop offset="100%" stopColor="#D4AF37" />
                    </linearGradient>
                    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="6" />
                    </filter>
                  </defs>

                  {/* landmass glow */}
                  <path d={SA_OUTLINE} fill="url(#routeGrad)" opacity="0.10" filter="url(#soft)" />
                  <path
                    d={SA_OUTLINE}
                    fill="url(#landGrad)"
                    stroke="rgba(212,175,55,0.35)"
                    strokeWidth="1.4"
                    vectorEffect="non-scaling-stroke"
                  />

                  {/* city lights */}
                  {cityLights.map(([cx, cy], i) => (
                    <motion.circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r={2}
                      fill="rgba(243,201,105,0.7)"
                      animate={{ opacity: [0.2, 0.75, 0.2] }}
                      transition={{ duration: 3 + (i % 5), repeat: Infinity, delay: (i % 7) * 0.4, ease: "easeInOut" }}
                    />
                  ))}

                  <text
                    x={520}
                    y={300}
                    textAnchor="middle"
                    style={{ letterSpacing: "10px" }}
                    fontSize="18"
                    fill="rgba(191,199,213,0.20)"
                    fontFamily="'Inter', sans-serif"
                  >
                    SAUDI ARABIA
                  </text>

                  {/* route */}
                  <motion.path
                    d={routePath}
                    fill="none"
                    stroke="url(#routeGrad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray="1 7"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.9 }}
                    transition={{ delay: 0.55, duration: 1.8, ease: "easeInOut" }}
                  />
                </svg>

                {/* pins + labels */}
                {stops.map((s, i) => (
                  <StopPin key={s.n} stop={s} index={i} onGo={go} />
                ))}
              </motion.div>

              {/* bottom row */}
              <div className="mt-8 flex flex-col gap-4 lg:flex-row">
                {/* trust badges */}
                <motion.div
                  className="flex flex-1 flex-wrap items-center justify-between gap-4 rounded-[24px] px-6 py-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.55 }}
                  style={{ background: "rgba(17,24,39,0.6)", backdropFilter: "blur(28px)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {trustBadges.map(({ Icon, title, sub }) => (
                    <div key={title} className="flex min-w-[120px] flex-col gap-1">
                      <Icon className="h-5 w-5" style={{ color: "#D4AF37" }} />
                      <span className="text-[13px] font-semibold text-white">{title}</span>
                      <span className="text-[10.5px] leading-tight" style={{ color: "rgba(191,199,213,0.65)" }}>
                        {sub}
                      </span>
                    </div>
                  ))}
                </motion.div>

                {/* quote card */}
                <motion.div
                  className="relative flex w-full items-center gap-4 overflow-hidden rounded-[24px] px-6 py-5 lg:w-[38%]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.78, duration: 0.55 }}
                  style={{ background: "rgba(17,24,39,0.6)", backdropFilter: "blur(28px)", border: "1px solid rgba(212,175,55,0.28)" }}
                >
                  <div className="flex flex-col">
                    <span className="text-[26px] leading-none" style={{ color: "rgba(212,175,55,0.5)", fontFamily: "'Playfair Display', serif" }}>
                      "
                    </span>
                    <p className="text-[13px] leading-relaxed" style={{ color: "rgba(255,255,255,0.9)", fontFamily: "'Playfair Display', serif" }}>
                      And proclaim to the people the Hajj; they will come to you on foot and on every lean camel.
                    </p>
                    <span className="mt-2 text-[10px] font-semibold uppercase" style={{ color: "rgba(212,175,55,0.85)", letterSpacing: "0.2em" }}>
                      Quran 22:27
                    </span>
                  </div>
                  <div className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[16px]" style={{ border: "1px solid rgba(212,175,55,0.3)" }}>
                    <img src="/hero-makkah.png" alt="" className="h-full w-full object-cover" style={{ filter: "brightness(0.85)" }} />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(overlay, document.body);
}

/* ───────────────────────── sub-components ───────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10.5px] font-semibold uppercase" style={{ color: "rgba(191,199,213,0.5)", letterSpacing: "0.22em" }}>
      {children}
    </span>
  );
}

function NavCard({ item, index, onGo }: { item: NavEntry; index: number; onGo: (href: string) => void }) {
  const { label, desc, Icon, href, active } = item;
  return (
    <motion.button
      type="button"
      onClick={() => onGo(href)}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.24 + index * 0.04, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      className="group flex items-center gap-3 rounded-[18px] px-4 py-3 text-left transition-all"
      style={{
        background: active ? "rgba(212,175,55,0.10)" : "rgba(17,24,39,0.5)",
        backdropFilter: "blur(20px)",
        border: active ? "1px solid rgba(212,175,55,0.4)" : "1px solid rgba(255,255,255,0.07)",
        borderLeft: active ? "3px solid #D4AF37" : "1px solid rgba(255,255,255,0.07)",
        boxShadow: active ? "0 0 22px rgba(212,175,55,0.18)" : "none",
      }}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] transition-all group-hover:scale-105"
        style={{
          background: active ? "rgba(212,175,55,0.16)" : "rgba(255,255,255,0.06)",
          color: active ? "#F3C969" : "rgba(212,175,55,0.85)",
        }}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex flex-col">
        <span className="text-[13.5px] font-semibold" style={{ color: active ? "#F3C969" : "rgba(255,255,255,0.9)" }}>
          {label}
        </span>
        <span className="text-[11px]" style={{ color: "rgba(191,199,213,0.6)" }}>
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

function StopPin({ stop, index, onGo }: { stop: Stop; index: number; onGo: (href: string) => void }) {
  const { n, title, sub, Icon, href, vx, vy, above } = stop;
  const leftPct = (vx / VBW) * 100;
  const topPct = (vy / VBH) * 100;

  return (
    <motion.button
      type="button"
      onClick={() => onGo(href)}
      className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.7 + index * 0.09, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* pulse ring */}
      <motion.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ width: 34, height: 34, border: "1px solid rgba(212,175,55,0.5)" }}
        animate={{ scale: [1, 1.9, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: index * 0.25 }}
      />
      {/* pin */}
      <span
        className="relative flex h-[34px] w-[34px] items-center justify-center rounded-full text-[13px] font-bold transition-transform group-hover:scale-110"
        style={{
          background: "linear-gradient(135deg,#f3c969,#d4af37)",
          color: "#08131f",
          boxShadow: "0 0 16px rgba(212,175,55,0.6), 0 4px 12px rgba(0,0,0,0.4)",
        }}
      >
        {n}
      </span>

      {/* label */}
      <span
        className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-center transition-all group-hover:-translate-y-[1px]"
        style={above ? { bottom: "calc(100% + 8px)" } : { top: "calc(100% + 8px)" }}
      >
        <span className="flex items-center gap-1.5">
          <Icon className="h-3.5 w-3.5" style={{ color: "#F3C969" }} />
          <span className="text-[12.5px] font-semibold text-white group-hover:text-[#F3C969]">{title}</span>
        </span>
        <span className="text-[10px]" style={{ color: "rgba(191,199,213,0.6)" }}>
          {sub}
        </span>
      </span>
    </motion.button>
  );
}
