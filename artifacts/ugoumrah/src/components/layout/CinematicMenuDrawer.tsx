import { AnimatePresence, motion } from "framer-motion";
import { X, Home, Compass, Star, FileText, BookOpen, Phone } from "lucide-react";
import { Link, useLocation } from "wouter";

const navItems = [
  { label: "Home",                 href: "/",              Icon: Home      },
  { label: "Explore Packages",     href: "/packages",      Icon: Compass   },
  { label: "Premium Services",     href: "/umrah-plus",    Icon: Star      },
  { label: "Visa & Documentation", href: "/visa",          Icon: FileText  },
  { label: "My Journey",           href: "/dashboard",     Icon: BookOpen  },
  { label: "Concierge",            href: "/ai-concierge",  Icon: Phone     },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function CinematicMenuDrawer({ open, onClose }: Props) {
  const [location] = useLocation();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop — cinematic dark blur */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[60]"
            style={{ background: "rgba(4,9,18,0.82)", backdropFilter: "blur(6px)" }}
            onClick={onClose}
          />

          {/* Drawer panel */}
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[70] flex flex-col"
            style={{
              width: "clamp(320px, 36vw, 480px)",
              background: "linear-gradient(160deg, #0c1a2a 0%, #08101a 60%, #06141f 100%)",
              borderLeft: "1px solid rgba(212,175,55,0.13)",
              boxShadow: "-32px 0 80px rgba(0,0,0,0.6)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-8 pt-8 pb-6"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <Link href="/" onClick={onClose}>
                <span
                  className="text-[22px] font-light tracking-wide"
                  style={{ color: "rgba(255,255,255,0.92)" }}
                >
                  <span style={{ color: "#D4AF37", fontWeight: 600 }}>UGOU</span>mrah
                </span>
              </Link>

              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full transition-all hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex flex-1 flex-col gap-1 px-5 pt-5">
              {navItems.map(({ label, href, Icon }, i) => {
                const active = location === href;
                return (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.055, duration: 0.36, ease: "easeOut" }}
                  >
                    <Link
                      href={href}
                      onClick={onClose}
                      className="group flex items-center gap-4 rounded-[14px] px-5 py-4 transition-all"
                      style={{
                        background: active ? "rgba(212,175,55,0.10)" : "transparent",
                        border: active
                          ? "1px solid rgba(212,175,55,0.18)"
                          : "1px solid transparent",
                      }}
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-all group-hover:scale-105"
                        style={{
                          background: active
                            ? "rgba(212,175,55,0.15)"
                            : "rgba(255,255,255,0.06)",
                          color: active ? "#D4AF37" : "rgba(255,255,255,0.55)",
                        }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span
                        className="text-[15px] font-medium tracking-wide"
                        style={{
                          color: active ? "#D4AF37" : "rgba(255,255,255,0.80)",
                        }}
                      >
                        {label}
                      </span>
                      {active && (
                        <span className="ml-auto text-[11px]" style={{ color: "rgba(212,175,55,0.55)" }}>
                          ›
                        </span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* CTA */}
            <motion.div
              className="px-5 pb-8 pt-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.36, ease: "easeOut" }}
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <Link href="/packages" onClick={onClose}>
                <button
                  type="button"
                  className="w-full rounded-[14px] py-4 text-[13px] font-bold uppercase tracking-[0.2em] transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "linear-gradient(135deg,#f3c969,#d4af37)",
                    color: "#08101a",
                    boxShadow: "0 8px 32px rgba(212,175,55,0.35)",
                  }}
                >
                  Begin Your Journey
                </button>
              </Link>
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
