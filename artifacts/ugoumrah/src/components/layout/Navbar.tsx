import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Globe, ChevronDown, Moon, Sun } from "lucide-react";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import type { PilgrimInfoSnapshot } from "@/types/content";
import { CinematicMenuDrawer } from "./CinematicMenuDrawer";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;

const menuLinks = [
  { label: "Packages", href: "/packages" },
  { label: "Hotels", href: "/hotels" },
  { label: "Transfers", href: "/transfers" },
  { label: "Visa", href: "/visa" },
  { label: "Tours", href: "/tours" },
  { label: "Umrah+", href: "/umrah-plus" },
  { label: "Makkah", href: "/makkah" },
  { label: "Madinah", href: "/madinah" },
  { label: "AI Concierge", href: "/ai-concierge" },
  { label: "Pilgrim Wallet", href: "/pilgrim-wallet" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => { setDrawerOpen(false); }, [location]);

  const nextPrayer = pilgrimInfo.prayerTimes.find(
    (p) => p.name === pilgrimInfo.nextPrayer,
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 h-[96px] backdrop-blur-[18px]"
      style={{ background: "rgba(8,16,26,0.88)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 sm:px-10">

        {/* Logo */}
        <Link href="/" className="flex flex-col justify-center gap-1">
          <img
            src="/logo.png"
            alt="UGO Umrah"
            className="h-[60px] w-auto object-contain object-left"
            style={{
              filter:
                "brightness(1.12) drop-shadow(0 0 12px rgba(212,175,55,0.45)) drop-shadow(0 2px 8px rgba(0,0,0,0.60))",
            }}
          />
          <span
            className="text-[8px] font-semibold uppercase tracking-[0.28em] whitespace-nowrap"
            style={{
              color: "#D4AF37",
              textShadow: "0 0 12px rgba(212,175,55,0.55)",
              letterSpacing: "0.28em",
            }}
          >
            Beyond Journey, With Care
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Language */}
          <button
            type="button"
            className="hidden items-center gap-1.5 rounded-full px-3 py-[7px] text-[11px] font-medium transition-colors hover:bg-white/10 sm:flex"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.88)" }}
          >
            <Globe className="h-3.5 w-3.5 opacity-75" />
            EN
            <ChevronDown className="h-3 w-3 opacity-50" />
          </button>

          {/* Currency */}
          <button
            type="button"
            className="hidden items-center gap-1.5 rounded-full px-3 py-[7px] text-[11px] font-medium transition-colors hover:bg-white/10 sm:flex"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.88)" }}
          >
            <span className="font-bold opacity-70">$</span>
            SAR
            <ChevronDown className="h-3 w-3 opacity-50" />
          </button>

          {/* Next prayer */}
          <div
            className="hidden items-center gap-2 rounded-full px-3 py-[7px] lg:flex"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)" }}
          >
            <Moon className="h-3.5 w-3.5 shrink-0" style={{ color: "#D4AF37" }} />
            <div className="flex flex-col leading-none">
              <span className="text-[9px] uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.48)" }}>
                {pilgrimInfo.nextPrayer}
              </span>
              <span className="text-[11px] font-semibold text-white">{nextPrayer?.time}</span>
            </div>
          </div>

          {/* Weather */}
          <div
            className="hidden items-center gap-2 rounded-full px-3 py-[7px] lg:flex"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.10)" }}
          >
            <Sun className="h-3.5 w-3.5 shrink-0 opacity-70 text-white" />
            <div className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold text-white">{pilgrimInfo.weather.tempC}°C</span>
              <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.48)" }}>
                {pilgrimInfo.location.split(",")[0]}
              </span>
            </div>
          </div>

          {/* Cinematic menu trigger — gold "···" pill */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="ml-2 flex h-[44px] w-[44px] items-center justify-center rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg,#f3c969,#d4af37)",
              color: "#08101a",
              boxShadow: "0 4px 20px rgba(212,175,55,0.45)",
              fontSize: "20px",
              letterSpacing: "1px",
              lineHeight: 1,
            }}
          >
            <span style={{ fontWeight: 900, letterSpacing: "2px", fontSize: "15px" }}>···</span>
          </button>
        </div>
      </div>

      {/* Cinematic drawer */}
      <CinematicMenuDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
