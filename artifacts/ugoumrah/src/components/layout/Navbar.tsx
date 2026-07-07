import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Globe, ChevronDown, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import type { PilgrimInfoSnapshot } from "@/types/content";
import { JourneyNavigationOverlay } from "./JourneyNavigationOverlay";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;

const chips = [
  { id: "lang", delay: 0 },
  { id: "currency", delay: 0.35 },
  { id: "prayer", delay: 0.70 },
  { id: "weather", delay: 1.05 },
];

export function Navbar() {
  const [location] = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(location !== "/");

  useEffect(() => { setDrawerOpen(false); }, [location]);

  useEffect(() => {
    const isHome = location === "/";
    const onScroll = () => setScrolled(!isHome || window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  const nextPrayer = pilgrimInfo.prayerTimes.find(
    (p) => p.name === pilgrimInfo.nextPrayer,
  );

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 h-[72px]"
      animate={{
        backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
      }}
      style={{
        background: scrolled
          ? "rgba(8,16,26,0.78)"
          : "linear-gradient(to bottom, rgba(6,12,22,0.60) 0%, transparent 100%)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.055)" : "none",
        transition: "background 0.40s ease, border-bottom 0.40s ease",
      }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between pl-[40px] pr-6 sm:pr-10">

        {/* Logo — 30% smaller, elegant, not dominant */}
        <Link href="/" className="flex flex-col justify-center gap-[2px]">
          <img
            src="/logo.png"
            alt="UGO Umrah"
            className="h-[36px] w-auto object-contain object-left"
            style={{
              filter:
                "brightness(1.08) drop-shadow(0 0 8px rgba(212,175,55,0.30)) drop-shadow(0 1px 4px rgba(0,0,0,0.50))",
            }}
          />
          <span
            className="text-[6.5px] font-light uppercase whitespace-nowrap"
            style={{
              color: "rgba(212,175,55,0.60)",
              letterSpacing: "0.32em",
            }}
          >
            Beyond Journey, With Care
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-1">

          {/* Language chip */}
          <motion.button
            type="button"
            className="hidden items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium hover:bg-white/10 transition-colors sm:flex"
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(255,255,255,0.07)",
              color: "rgba(255,255,255,0.72)",
            }}
            animate={{ y: [0, -1.2, 0] }}
            transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 0 }}
          >
            <Globe className="h-3.5 w-3.5 opacity-65" />
            EN
            <ChevronDown className="h-3 w-3 opacity-40" />
          </motion.button>

          {/* Currency chip */}
          <motion.button
            type="button"
            className="hidden items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium hover:bg-white/10 transition-colors sm:flex"
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(255,255,255,0.07)",
              color: "rgba(255,255,255,0.72)",
            }}
            animate={{ y: [0, -1.2, 0] }}
            transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
          >
            <span className="font-bold opacity-55 text-[11px]">$</span>
            SAR
            <ChevronDown className="h-3 w-3 opacity-40" />
          </motion.button>

          {/* Prayer chip */}
          <motion.div
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 lg:flex"
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
            animate={{ y: [0, -1.2, 0] }}
            transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 0.70 }}
          >
            <Moon className="h-3.5 w-3.5 shrink-0" style={{ color: "#D4AF37" }} />
            <div className="flex flex-col leading-none">
              <span className="text-[9px] uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.38)" }}>
                {pilgrimInfo.nextPrayer}
              </span>
              <span className="text-[11px] font-semibold text-white">{nextPrayer?.time}</span>
            </div>
          </motion.div>

          {/* Weather chip */}
          <motion.div
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 lg:flex"
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
            animate={{ y: [0, -1.2, 0] }}
            transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 1.05 }}
          >
            <Sun className="h-3.5 w-3.5 shrink-0 opacity-70 text-white" />
            <div className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold text-white">{pilgrimInfo.weather.tempC}°C</span>
              <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.38)" }}>
                {pilgrimInfo.location.split(",")[0]}
              </span>
            </div>
          </motion.div>

          {/* Gold "···" — brightest element, shimmer */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="ml-1.5 flex h-[40px] w-[40px] items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95 gold-shimmer-btn"
            style={{
              background: "linear-gradient(135deg,#f3c969 0%,#d4af37 50%,#f3c969 100%)",
              backgroundSize: "200% auto",
              color: "#08101a",
              boxShadow:
                "0 0 0 1px rgba(243,201,105,0.35), 0 0 20px rgba(212,175,55,0.65), 0 0 40px rgba(212,175,55,0.30), 0 4px 14px rgba(0,0,0,0.40)",
            }}
          >
            <span style={{ fontWeight: 900, letterSpacing: "2px", fontSize: "13px" }}>···</span>
          </button>
        </div>
      </div>

      <JourneyNavigationOverlay open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </motion.header>
  );
}
