import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Globe, ChevronDown, Moon, Sun } from "lucide-react";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import type { PilgrimInfoSnapshot } from "@/types/content";
import { CinematicMenuDrawer } from "./CinematicMenuDrawer";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;

export function Navbar() {
  const [location] = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => { setDrawerOpen(false); }, [location]);

  const nextPrayer = pilgrimInfo.prayerTimes.find(
    (p) => p.name === pilgrimInfo.nextPrayer,
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 h-[78px] backdrop-blur-[22px]"
      style={{
        background: "rgba(8,16,26,0.62)",
        borderBottom: "1px solid rgba(255,255,255,0.055)",
      }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 sm:px-10">

        {/* Logo */}
        <Link href="/" className="flex flex-col justify-center gap-[3px]">
          <img
            src="/logo.png"
            alt="UGO Umrah"
            className="h-[51px] w-auto object-contain object-left"
            style={{
              filter:
                "brightness(1.10) drop-shadow(0 0 10px rgba(212,175,55,0.38)) drop-shadow(0 2px 6px rgba(0,0,0,0.55))",
            }}
          />
          <span
            className="text-[7.5px] font-medium uppercase whitespace-nowrap"
            style={{
              color: "rgba(212,175,55,0.80)",
              letterSpacing: "0.30em",
            }}
          >
            Beyond Journey, With Care
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-1.5">
          {/* Language */}
          <button
            type="button"
            className="hidden items-center gap-1 rounded-full px-2.5 py-1.5 text-[10.5px] font-medium transition-colors hover:bg-white/10 sm:flex"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.78)",
            }}
          >
            <Globe className="h-3 w-3 opacity-70" />
            EN
            <ChevronDown className="h-2.5 w-2.5 opacity-45" />
          </button>

          {/* Currency */}
          <button
            type="button"
            className="hidden items-center gap-1 rounded-full px-2.5 py-1.5 text-[10.5px] font-medium transition-colors hover:bg-white/10 sm:flex"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.78)",
            }}
          >
            <span className="font-bold opacity-60">$</span>
            SAR
            <ChevronDown className="h-2.5 w-2.5 opacity-45" />
          </button>

          {/* Next prayer */}
          <div
            className="hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 lg:flex"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Moon className="h-3 w-3 shrink-0" style={{ color: "#D4AF37" }} />
            <div className="flex flex-col leading-none">
              <span className="text-[8.5px] uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.42)" }}>
                {pilgrimInfo.nextPrayer}
              </span>
              <span className="text-[10.5px] font-semibold text-white">{nextPrayer?.time}</span>
            </div>
          </div>

          {/* Weather */}
          <div
            className="hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 lg:flex"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Sun className="h-3 w-3 shrink-0 opacity-65 text-white" />
            <div className="flex flex-col leading-none">
              <span className="text-[10.5px] font-semibold text-white">{pilgrimInfo.weather.tempC}°C</span>
              <span className="text-[8.5px]" style={{ color: "rgba(255,255,255,0.42)" }}>
                {pilgrimInfo.location.split(",")[0]}
              </span>
            </div>
          </div>

          {/* Cinematic menu trigger — gold "···" pill — brightest element */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="ml-1.5 flex h-[42px] w-[42px] items-center justify-center rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg,#f3c969,#d4af37)",
              color: "#08101a",
              boxShadow:
                "0 0 0 1px rgba(243,201,105,0.30), 0 0 18px rgba(212,175,55,0.60), 0 0 36px rgba(212,175,55,0.28), 0 4px 16px rgba(0,0,0,0.40)",
            }}
          >
            <span style={{ fontWeight: 900, letterSpacing: "2px", fontSize: "14px" }}>···</span>
          </button>
        </div>
      </div>

      {/* Cinematic drawer */}
      <CinematicMenuDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </header>
  );
}
