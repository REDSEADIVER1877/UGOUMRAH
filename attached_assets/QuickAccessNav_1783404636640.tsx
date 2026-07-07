/**
 * UGOUmrah — Quick Access Navigation Section
 * Standalone drop-in component. Copy this file into any React project.
 * Requires only React — no external icon library needed.
 *
 * Usage:
 *   import { QuickAccessNav } from "./components/QuickAccessNav";
 *   <QuickAccessNav />
 */

import { useState } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const GOLD    = "#D4AF37";
const NAVY    = "#08131F";
const SURFACE = "#111827";
const IVORY   = "#F5EBD7";
const G_BORDER = "rgba(255,255,255,0.08)";

// ─── ICON SVGs (24 × 24 viewBox, stroke-based, gold) ─────────────────────────

/** 1. Gift box with ribbon and bow */
function IconPackages() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" width={24} height={24}>
      {/* Box body */}
      <path d="M4 11h16v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9z" />
      {/* Lid */}
      <rect x="2" y="8" width="20" height="3" rx="1" />
      {/* Ribbon — vertical */}
      <line x1="12" y1="8" x2="12" y2="21" />
      {/* Ribbon — horizontal on body */}
      <line x1="4"  y1="15.5" x2="20" y2="15.5" />
      {/* Bow — left loop */}
      <path d="M12 8 C12 8 10.5 3.5 8 4.5 C6 5.5 7 8 12 8" />
      {/* Bow — right loop */}
      <path d="M12 8 C12 8 13.5 3.5 16 4.5 C18 5.5 17 8 12 8" />
    </svg>
  );
}

/** 2. Hotel building with peaked roof, windows and door */
function IconHotels() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" width={24} height={24}>
      {/* Building body */}
      <path d="M3 22V10l9-7 9 7v12" />
      {/* Door */}
      <rect x="10" y="16" width="4" height="6" rx="0.5" />
      {/* Left top window */}
      <rect x="5"  y="12" width="3" height="2.5" rx="0.5" />
      {/* Right top window */}
      <rect x="16" y="12" width="3" height="2.5" rx="0.5" />
      {/* Left bottom window */}
      <rect x="5"  y="16" width="3" height="2.5" rx="0.5" />
      {/* Right bottom window */}
      <rect x="16" y="16" width="3" height="2.5" rx="0.5" />
      {/* Star badge on roof peak */}
      <path d="M12 2l.5 1.6H14l-1.3.95.5 1.6L12 5.2l-1.2.95.5-1.6L10 3.6h1.5z"
        fill={GOLD} stroke="none" />
    </svg>
  );
}

/** 3. Airplane viewed from above */
function IconFlights() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" width={24} height={24}>
      {/* Main fuselage + wings + tail — one unified path */}
      <path d="M12 2c-1 0-2 1.5-2 5v1.5L4 12v2l6-1.5V15l-2.5 1.5V18L12 17l4.5 1v-1.5L14 15v-2.5L20 14v-2l-6-3.5V7c0-3.5-1-5-2-5z" />
    </svg>
  );
}

/** 4. Car / transfer vehicle — side view */
function IconTransfers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" width={24} height={24}>
      {/* Lower body */}
      <path d="M2 14h20v4a1 1 0 01-1 1H3a1 1 0 01-1-1v-4z" />
      {/* Cabin roof shape */}
      <path d="M4 14l2.5-5h11L20 14" />
      {/* Window divider */}
      <line x1="12" y1="9" x2="12" y2="14" />
      {/* Window line */}
      <line x1="4.5" y1="14" x2="19.5" y2="14" />
      {/* Front wheel */}
      <circle cx="6.5" cy="19" r="2" />
      {/* Front hub */}
      <circle cx="6.5" cy="19" r="0.75" fill={GOLD} stroke="none" />
      {/* Rear wheel */}
      <circle cx="17.5" cy="19" r="2" />
      {/* Rear hub */}
      <circle cx="17.5" cy="19" r="0.75" fill={GOLD} stroke="none" />
    </svg>
  );
}

/** 5. Visa / travel card with globe emblem */
function IconVisa() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" width={24} height={24}>
      {/* Card */}
      <rect x="2" y="5" width="20" height="14" rx="2" />
      {/* Globe circle */}
      <circle cx="8" cy="12" r="3" />
      {/* Globe meridians */}
      <path d="M5.2 10.5a4 4 0 005.6 0" strokeWidth="1" />
      <path d="M5.2 13.5a4 4 0 005.6 0" strokeWidth="1" />
      <line x1="8" y1="9" x2="8" y2="15" strokeWidth="1" />
      {/* Text lines right of globe */}
      <line x1="13.5" y1="10" x2="20"   y2="10" strokeWidth="1.25" />
      <line x1="13.5" y1="12.5" x2="20" y2="12.5" strokeWidth="1.25" />
      <line x1="13.5" y1="15"  x2="17"  y2="15"  strokeWidth="1.25" />
    </svg>
  );
}

/** 6. Folded map with location pin */
function IconTours() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" width={24} height={24}>
      {/* Map outline */}
      <path d="M3 6l6-2.5L15 6l6-2.5V18l-6 2.5L9 18l-6 2.5V6z" />
      {/* Map fold lines */}
      <line x1="9" y1="3.5" x2="9"  y2="18" strokeWidth="1" opacity="0.6" />
      <line x1="15" y1="6" x2="15" y2="20.5" strokeWidth="1" opacity="0.6" />
      {/* Location pin — teardrop */}
      <path d="M12 7a3.5 3.5 0 00-3.5 3.5c0 3.5 3.5 6.5 3.5 6.5s3.5-3 3.5-6.5A3.5 3.5 0 0012 7z" />
      {/* Pin inner dot */}
      <circle cx="12" cy="10.5" r="1.2" fill={GOLD} stroke="none" />
    </svg>
  );
}

/** 7. Robot / AI assistant head */
function IconAIConcierge() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" width={24} height={24}>
      {/* Head */}
      <rect x="5" y="8" width="14" height="12" rx="4" />
      {/* Left eye */}
      <circle cx="9.5" cy="13" r="1.5" />
      <circle cx="9.5" cy="13" r="0.5" fill={GOLD} stroke="none" />
      {/* Right eye */}
      <circle cx="14.5" cy="13" r="1.5" />
      <circle cx="14.5" cy="13" r="0.5" fill={GOLD} stroke="none" />
      {/* Smile */}
      <path d="M9.5 16.5q2.5 2 5 0" />
      {/* Antenna stem */}
      <line x1="12" y1="8" x2="12" y2="5" />
      {/* Antenna orb */}
      <circle cx="12" cy="4.2" r="1.2" />
      {/* Left ear */}
      <line x1="5" y1="12.5" x2="3" y2="12.5" />
      {/* Right ear */}
      <line x1="19" y1="12.5" x2="21" y2="12.5" />
    </svg>
  );
}

/** 8. Islamic crescent + plus (Umrah premium tier) */
function IconUmrahPlus() {
  return (
    <svg viewBox="0 0 24 24" fill="none" width={24} height={24}>
      {/* Crescent — outer circle */}
      <circle cx="10" cy="12" r="7.5" stroke={GOLD} strokeWidth="1.5" fill="none" />
      {/* Crescent — inner offset circle masks to create moon shape */}
      <circle cx="13.5" cy="12" r="6.2" stroke="none" fill={SURFACE} />
      {/* Plus sign */}
      <line x1="19" y1="7"  x2="19" y2="15" stroke={GOLD} strokeWidth="1.75" strokeLinecap="round" />
      <line x1="15" y1="11" x2="23" y2="11" stroke={GOLD} strokeWidth="1.75" strokeLinecap="round" />
      {/* Small star near top horn */}
      <path d="M13.5 5.5l.5 1.4H15.5l-1.2.9.45 1.4-1.25-.9-1.25.9.45-1.4-1.2-.9H13z"
        fill={GOLD} />
    </svg>
  );
}

// ─── TILE DATA ────────────────────────────────────────────────────────────────
const TILES = [
  { id: "packages",     Icon: IconPackages,    label: "Packages",     sub: "Best Deals"     },
  { id: "hotels",       Icon: IconHotels,      label: "Hotels",       sub: "Near Haram"     },
  { id: "flights",      Icon: IconFlights,     label: "Flights",      sub: "Best Prices"    },
  { id: "transfers",    Icon: IconTransfers,   label: "Transfers",    sub: "Comfort & Safe" },
  { id: "visa",         Icon: IconVisa,        label: "Visa",         sub: "Fast & Easy"    },
  { id: "tours",        Icon: IconTours,       label: "Tours",        sub: "Spiritual Tours"},
  { id: "ai-concierge", Icon: IconAIConcierge, label: "AI Concierge", sub: "24/7 Support"   },
  { id: "umrah-plus",   Icon: IconUmrahPlus,   label: "Umrah+",       sub: "Explore More"   },
];

// ─── SINGLE TILE ─────────────────────────────────────────────────────────────
function Tile({ Icon, label, sub }: { Icon: () => JSX.Element; label: string; sub: string }) {
  const [hov, setHov] = useState(false);
  const [press, setPress] = useState(false);

  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        padding: "18px 8px",
        borderRadius: 16,
        border: `1px solid ${hov ? "rgba(212,175,55,0.35)" : "transparent"}`,
        background: hov ? "rgba(212,175,55,0.06)" : "transparent",
        cursor: "pointer",
        flex: "1 1 0",
        transition: "all 0.2s ease",
        transform: press ? "scale(0.97)" : "scale(1)",
        position: "relative",
      }}
    >
      {/* Active indicator dot */}
      {press && (
        <div style={{
          position: "absolute", top: 8, right: 8,
          width: 8, height: 8, borderRadius: "50%",
          background: GOLD,
          boxShadow: "0 0 6px rgba(212,175,55,0.6)",
        }} />
      )}

      {/* Icon container — 56 × 56, radius 16 */}
      <div style={{
        width: 56, height: 56,
        borderRadius: 16,
        background: hov
          ? "rgba(212,175,55,0.14)"
          : "rgba(255,255,255,0.05)",
        border: `1px solid ${hov ? "rgba(212,175,55,0.4)" : "rgba(212,175,55,0.18)"}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.2s ease",
        boxShadow: hov ? "0 0 16px rgba(212,175,55,0.12)" : "none",
      }}>
        <Icon />
      </div>

      {/* Label */}
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        fontWeight: 600,
        color: hov ? IVORY : "rgba(245,235,215,0.9)",
        lineHeight: 1.2,
        textAlign: "center",
        transition: "color 0.2s",
      }}>
        {label}
      </span>

      {/* Subtitle */}
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        fontWeight: 400,
        color: hov ? "rgba(212,175,55,0.9)" : "rgba(212,175,55,0.6)",
        lineHeight: 1.2,
        textAlign: "center",
        transition: "color 0.2s",
      }}>
        {sub}
      </span>
    </button>
  );
}

// ─── SECTION ─────────────────────────────────────────────────────────────────
export function QuickAccessNav() {
  return (
    <section
      style={{
        background: SURFACE,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "8px 48px",
      }}
    >
      <div
        style={{
          maxWidth: 1340,
          margin: "0 auto",
          display: "flex",
          alignItems: "stretch",
          gap: 4,
        }}
      >
        {TILES.map(({ id, Icon, label, sub }) => (
          <Tile key={id} Icon={Icon} label={label} sub={sub} />
        ))}
      </div>
    </section>
  );
}

export default QuickAccessNav;
