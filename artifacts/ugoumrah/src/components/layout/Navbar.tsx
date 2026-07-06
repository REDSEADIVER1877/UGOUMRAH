import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Globe, Wallet, Moon, Sun, User, MoreHorizontal, X } from "lucide-react";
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

/**
 * Transparent, icon-only global header per the exact luxury reference: no
 * traditional nav links — logo on the left, a row of status icons on the
 * right, and a single gold circular three-dot button that is the ONLY
 * navigation entry point (opens a glass dropdown menu with the full route
 * list). Transparent over the hero, gains a glass background after
 * scrolling (or immediately on every non-home route, since there's no hero
 * behind it there).
 */
export function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    if (!isHome) return;
    function onScroll() {
      setScrolled(window.scrollY > 48);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const nextPrayerTime = pilgrimInfo.prayerTimes.find((p) => p.name === pilgrimInfo.nextPrayer)?.time;

  const statusIcons = [
    { key: "language", icon: Globe, label: "Language: EN" },
    { key: "currency", icon: Wallet, label: "Currency: SAR" },
    { key: "prayer", icon: Moon, label: `Next prayer: ${pilgrimInfo.nextPrayer} ${nextPrayerTime}` },
    { key: "weather", icon: Sun, label: `${pilgrimInfo.weather.tempC}\u00b0C in ${pilgrimInfo.location.split(",")[0]}` },
    { key: "login", icon: User, label: "Login", href: "/login" },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[88px] transition-all duration-500",
        transparent ? "bg-transparent" : "backdrop-blur-[20px]",
      )}
      style={
        transparent
          ? undefined
          : { background: "rgba(10, 29, 43, 0.75)", borderBottom: "1px solid var(--home-border-glass)" }
      }
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 sm:px-12">
        <Link href="/" className="flex items-center" style={{ height: 46 }}>
          <span className="font-serif text-2xl font-medium tracking-tight text-[var(--home-text-primary)]">
            UGOUmrah
          </span>
        </Link>

        <div className="flex items-center gap-5">
          {statusIcons.map((item) =>
            item.href ? (
              <Link
                key={item.key}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-transform hover:scale-105"
                style={{ background: "rgba(255,255,255,0.06)", borderColor: "var(--home-border-glass)" }}
              >
                <item.icon className="h-[18px] w-[18px] text-[var(--home-text-primary)]" />
              </Link>
            ) : (
              <span
                key={item.key}
                aria-label={item.label}
                title={item.label}
                className="hidden h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-transform hover:scale-105 sm:flex"
                style={{ background: "rgba(255,255,255,0.06)", borderColor: "var(--home-border-glass)" }}
              >
                <item.icon className="h-[18px] w-[18px] text-[var(--home-text-primary)]" />
              </span>
            ),
          )}

          <div className="relative">
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center justify-center rounded-full text-[var(--home-bg-primary)] shadow-lg transition-transform hover:scale-105"
              style={{
                width: 56,
                height: 56,
                background: "linear-gradient(135deg, var(--home-gold-light), var(--home-gold-primary))",
                boxShadow: "var(--home-shadow-gold)",
              }}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <MoreHorizontal className="h-6 w-6" />}
            </button>

            {menuOpen && (
              <div
                className="absolute right-0 top-[68px] w-64 rounded-[20px] border p-2 backdrop-blur-[20px]"
                style={{
                  background: "var(--home-bg-card)",
                  borderColor: "var(--home-border-glass)",
                  boxShadow: "var(--home-shadow-card)",
                }}
              >
                <nav className="flex flex-col">
                  {menuLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "rounded-[12px] px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/10",
                        location === link.href
                          ? "text-[var(--home-gold-primary)]"
                          : "text-[var(--home-text-secondary)]",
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
