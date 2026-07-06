import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Globe, Coins, Clock, CloudSun, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";
import navLinks from "@/data/nav.json";
import type { NavLink } from "@/types/content";
import { cn } from "@/lib/utils";

const links = navLinks as NavLink[];

/**
 * Global navigation. On the homepage it starts transparent over the
 * full-screen hero and crossfades into a glass bar on scroll; on every other
 * route it renders the glass bar immediately since there's no hero behind it.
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
        transparent
          ? "bg-transparent"
          : "border-b border-white/10 bg-[hsl(205_62%_9%)]/70 shadow-sm backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-serif text-xl font-medium tracking-tight text-white">
          UGOUmrah
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/10",
                location === link.href ? "text-[hsl(var(--heritage-gold))]" : "text-white/80",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-1 border-r border-white/15 pr-2 mr-1 lg:flex">
            <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10" aria-label="Language">
              <Globe className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10" aria-label="Currency">
              <Coins className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10" aria-label="Prayer times">
              <Clock className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10" aria-label="Weather">
              <CloudSun className="h-4 w-4" />
            </Button>
          </div>

          <ThemeToggle />

          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden border-white/25 text-white hover:bg-white/10 sm:inline-flex"
          >
            <Link href="/login">Login</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/80 hover:bg-white/10" aria-label="More">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/pilgrim-wallet">Pilgrim Wallet</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/about">About</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/contact">Contact</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="icon"
            className="text-white/80 hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[hsl(205_62%_9%)]/95 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-full px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="rounded-full px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/10"
            >
              Login
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
