import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Globe, ChevronDown, Clock, Sun, User, Moon, X } from "lucide-react";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import type { PilgrimInfoSnapshot } from "@/types/content";
import { cn } from "@/lib/utils";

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

function MosqueEmblem() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M13 2.5 C11 2.5 9.5 4 9.5 5.5 C9.5 7 11 8.5 13 8.5 C15 8.5 16.5 7 16.5 5.5 C16.5 4 15 2.5 13 2.5Z"
        fill="#D4AF37"
        opacity="0.9"
      />
      <circle cx="14" cy="4.8" r="2.2" fill="rgba(10,29,43,0.85)" />
      <rect x="11.5" y="7.5" width="3" height="14.5" rx="0.5" fill="#D4AF37" opacity="0.85" />
      <path d="M8 12 Q8 9 13 9 Q18 9 18 12 Z" fill="#D4AF37" opacity="0.9" />
      <rect x="8" y="12" width="10" height="10" rx="0.5" fill="#D4AF37" opacity="0.75" />
      <path d="M11 22 V17.5 Q13 15.5 15 17.5 V22 Z" fill="rgba(10,29,43,0.55)" />
      <rect x="3.5" y="10" width="2" height="12" rx="0.5" fill="#D4AF37" opacity="0.65" />
      <path d="M3.5 10 Q4.5 7.5 5.5 10 Z" fill="#D4AF37" opacity="0.65" />
      <rect x="20.5" y="10" width="2" height="12" rx="0.5" fill="#D4AF37" opacity="0.65" />
      <path d="M20.5 10 Q21.5 7.5 22.5 10 Z" fill="#D4AF37" opacity="0.65" />
    </svg>
  );
}

/**
 * Global header matching the reference screenshot exactly:
 * – Left: gold emblem + "UGOUmrah" + "BEYOND JOURNEY, WITH CARE" tagline
 * – Right: pill-style info items (Language, Currency, Prayer, Weather) + gold "A" avatar
 * – Always dark glass background (consistent over hero and every other route)
 */
export function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const nextPrayer = pilgrimInfo.prayerTimes.find(
    (p) => p.name === pilgrimInfo.nextPrayer,
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 h-[72px] backdrop-blur-[20px]"
      style={{
        background: "rgba(10, 29, 43, 0.82)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 sm:px-10">
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-3">
          <div
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[10px]"
            style={{
              background: "rgba(212,175,55,0.12)",
              border: "1.5px solid rgba(212,175,55,0.45)",
            }}
          >
            <MosqueEmblem />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[18px] font-bold tracking-tight text-white">
              UGOUmrah
            </span>
            <span
              className="mt-0.5 text-[9px] uppercase tracking-[0.18em]"
              style={{ color: "#D4AF37" }}
            >
              Beyond Journey, With Care
            </span>
          </div>
        </Link>

        {/* ── Right status items + avatar ── */}
        <div className="flex items-center gap-2">
          {/* Language */}
          <button
            type="button"
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors hover:bg-white/10 sm:flex"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="font-medium">EN</span>
            <ChevronDown className="h-3 w-3 opacity-60" />
          </button>

          {/* Currency */}
          <button
            type="button"
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors hover:bg-white/10 sm:flex"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "rgba(255,255,255,0.85)",
            }}
          >
            <span className="text-[11px] font-bold opacity-80">$</span>
            <span className="font-medium">SAR</span>
            <ChevronDown className="h-3 w-3 opacity-60" />
          </button>

          {/* Prayer time */}
          <div
            className="hidden items-center gap-2 rounded-full px-3 py-1.5 lg:flex"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <Moon className="h-3.5 w-3.5 shrink-0" style={{ color: "#D4AF37" }} />
            <div className="flex flex-col leading-none">
              <span className="text-[9px] uppercase tracking-wide" style={{ color: "rgba(255,255,255,0.55)" }}>
                {pilgrimInfo.nextPrayer}
              </span>
              <span className="text-[11px] font-semibold text-white">
                {nextPrayer?.time}
              </span>
            </div>
          </div>

          {/* Weather */}
          <div
            className="hidden items-center gap-2 rounded-full px-3 py-1.5 lg:flex"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <Sun className="h-3.5 w-3.5 shrink-0" style={{ color: "rgba(255,255,255,0.7)" }} />
            <div className="flex flex-col leading-none">
              <span className="text-[11px] font-semibold text-white">
                {pilgrimInfo.weather.tempC}°C
              </span>
              <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.55)" }}>
                {pilgrimInfo.location.split(",")[0]}
              </span>
            </div>
          </div>

          {/* Account avatar + nav menu */}
          <div className="relative ml-1">
            <button
              type="button"
              aria-label="Account / menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full text-[15px] font-bold transition-transform hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #F3C969, #D4AF37)",
                color: "#0a1d2b",
                boxShadow: "0 4px 16px rgba(212,175,55,0.35)",
              }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <User className="h-4 w-4" />}
            </button>

            {menuOpen && (
              <div
                className="absolute right-0 top-[54px] w-56 rounded-[18px] border p-2 backdrop-blur-[20px]"
                style={{
                  background: "rgba(10,29,43,0.92)",
                  borderColor: "rgba(255,255,255,0.10)",
                  boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
                }}
              >
                <nav className="flex flex-col">
                  {menuLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "rounded-[10px] px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/10",
                        location === link.href
                          ? "text-[#D4AF37]"
                          : "text-white/75",
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
