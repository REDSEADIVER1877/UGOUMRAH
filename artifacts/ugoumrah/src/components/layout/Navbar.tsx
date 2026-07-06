import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Globe, Sun, Moon } from "lucide-react";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import type { PilgrimInfoSnapshot } from "@/types/content";
import { cn } from "@/lib/utils";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;

const links = [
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
 * Global glass navigation matching the approved cinematic homepage
 * reference: transparent over the hero, crossfades to a dark glass bar on
 * scroll (and renders glass immediately on every other route, since there's
 * no hero behind it there).
 */
export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        transparent ? "bg-transparent" : "border-b backdrop-blur-[20px]",
      )}
      style={
        transparent
          ? undefined
          : { background: "rgba(4, 15, 23, 0.75)", borderColor: "var(--home-border-glass)" }
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-xl font-medium tracking-tight text-[var(--home-text-primary)]">
            UGOUmrah
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--home-text-muted)]">
            Inspired Journey, Elevated
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-white/10",
                location === link.href ? "text-[var(--home-gold-primary)]" : "text-[var(--home-text-secondary)]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-3 border-r pr-3 text-xs text-[var(--home-text-secondary)] lg:flex" style={{ borderColor: "var(--home-border-light)" }}>
            <span className="flex items-center gap-1">
              <Globe className="h-3.5 w-3.5" />
              EN
            </span>
            <span>SAR</span>
            <span className="flex items-center gap-1">
              <Moon className="h-3.5 w-3.5" />
              {pilgrimInfo.nextPrayer} {pilgrimInfo.prayerTimes.find((p) => p.name === pilgrimInfo.nextPrayer)?.time}
            </span>
            <span className="flex items-center gap-1">
              <Sun className="h-3.5 w-3.5" />
              {pilgrimInfo.weather.tempC}°C {pilgrimInfo.location.split(",")[0]}
            </span>
          </div>

          <Link
            href="/login"
            aria-label="Login"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--home-bg-primary)]"
            style={{ background: "linear-gradient(135deg, var(--home-gold-light), var(--home-gold-primary))" }}
          >
            <Menu className="h-4 w-4 lg:hidden" />
            <span className="hidden text-xs font-semibold lg:block">GO</span>
          </Link>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--home-text-primary)] hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t px-4 py-3 backdrop-blur-[20px] lg:hidden"
          style={{ background: "rgba(4, 15, 23, 0.95)", borderColor: "var(--home-border-glass)" }}
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--home-text-secondary)] hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-full px-3 py-2 text-sm font-medium text-[var(--home-text-secondary)] hover:bg-white/10"
            >
              Login
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
