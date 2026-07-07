import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { PilgrimInfoCard } from "./PilgrimInfoCard";
import { SmartSearchBar } from "./SmartSearchBar";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface HeroSectionProps {
  info: PilgrimInfoSnapshot;
}

export function HeroSection({ info }: HeroSectionProps) {
  return (
    <section className="relative flex h-[100vh] min-h-[680px] w-full items-center">

      {/* ── Background — overflow-hidden clips the zoom ── */}
      <div className="absolute inset-0 overflow-hidden">

        {/* 35-second cinematic zoom */}
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img
            src="/hero-makkah.png"
            alt="Makkah Grand Mosque"
            className="h-full w-full object-cover object-center"
            draggable={false}
            style={{
              /* Keep the warm amber/golden sunset colours — no hue shift */
              filter: "saturate(1.05) brightness(0.88) contrast(1.06)",
            }}
          />
        </motion.div>

        {/* Layer 1 — Warm amber Kaaba spotlight */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 42% 50% at 58% 60%, rgba(255,210,100,0.10) 0%, transparent 68%)",
          }}
        />

        {/* Layer 2 — Left readability gradient (text side only) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(100deg, rgba(8,16,26,0.92) 0%, rgba(8,16,26,0.60) 38%, rgba(8,16,26,0.18) 62%, rgba(8,16,26,0.06) 100%)",
          }}
        />

        {/* Layer 3 — Top & bottom fade (navbar + search bar overlap) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,16,26,0.50) 0%, transparent 22%, transparent 68%, rgba(8,16,26,0.72) 100%)",
          }}
        />

        {/* Layer 4 — Vignette: edge darkening, centre stays bright */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 82% 80% at 50% 48%, transparent 36%, rgba(4,9,18,0.70) 100%)",
          }}
        />
      </div>

      {/* ── Main content ── */}
      {/* Navbar is position:fixed — it takes no layout height. No pt offset needed. */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-12 px-6 sm:px-10">

        {/* Left — text block */}
        <div className="max-w-[600px]">

          {/* Eyebrow */}
          <motion.p
            className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "#D4AF37" }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            A Quieter Way to Journey
          </motion.p>

          {/* Headline */}
          <motion.h1
            className="font-serif font-bold tracking-tight text-white"
            style={{ fontSize: "clamp(54px, 6.4vw, 86px)", lineHeight: 1.10 }}
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.20, ease: [0.22, 1, 0.36, 1] }}
          >
            A Journey
            <br />
            That Changes
            <br />
            <span style={{ color: "#D4AF37" }}>Everything</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mt-4 text-[15.5px]"
            style={{ color: "rgba(255,255,255,0.62)", maxWidth: "520px", lineHeight: 1.84 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.60, delay: 0.30, ease: [0.22, 1, 0.36, 1] }}
          >
            Thoughtfully planned, personally cared for.
            <br />
            Your Umrah journey, elevated with trust,
            <br />
            comfort and spiritual connection.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-6 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.40, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              whileHover={{ y: -3, scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
            >
              <Link
                href="/packages"
                className="inline-flex items-center gap-2.5 rounded-full px-9 py-[15px] text-[14px] font-semibold"
                style={{
                  background: "linear-gradient(135deg,#f3c969,#d4af37)",
                  color: "#08101a",
                  boxShadow: "0 6px 28px rgba(212,175,55,0.42)",
                  transition: "box-shadow 0.22s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 10px 40px rgba(212,175,55,0.68), 0 0 0 1px rgba(243,201,105,0.32)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 6px 28px rgba(212,175,55,0.42)";
                }}
              >
                Plan My Umrah
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </Link>
            </motion.div>

            <motion.button
              type="button"
              className="inline-flex items-center gap-2.5 rounded-full border px-9 py-[15px] text-[14px] font-medium text-white"
              style={{
                background: "rgba(255,255,255,0.065)",
                borderColor: "rgba(255,255,255,0.20)",
                backdropFilter: "blur(10px)",
                transition: "background 0.22s ease, border-color 0.22s ease",
              }}
              whileHover={{ y: -3, scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "rgba(255,255,255,0.12)";
                el.style.borderColor = "rgba(255,255,255,0.32)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "rgba(255,255,255,0.065)";
                el.style.borderColor = "rgba(255,255,255,0.20)";
              }}
            >
              <Play className="h-3.5 w-3.5" strokeWidth={2} />
              Watch Experience
            </motion.button>
          </motion.div>
        </div>

        {/* Right — glass info card */}
        <div className="hidden lg:block">
          <PilgrimInfoCard info={info} />
        </div>
      </div>

      {/* ── Scroll indicator — below CTAs, above search bar ── */}
      <motion.div
        className="absolute bottom-[108px] left-1/2 -translate-x-1/2 z-40 flex items-center justify-center cursor-pointer"
        initial={{ opacity: 0, scale: 0.80 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.20, duration: 0.90, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: "smooth" })}
      >
        {/* Outer pulse ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 56,
            height: 56,
            border: "1px solid rgba(212,175,55,0.35)",
            boxShadow: "0 0 0 0 rgba(212,175,55,0.35)",
          }}
          animate={{
            scale: [1, 1.28, 1],
            opacity: [0.55, 0, 0.55],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
        />

        {/* Main circle */}
        <motion.div
          className="relative flex h-[48px] w-[48px] items-center justify-center rounded-full"
          style={{
            border: "1.5px solid rgba(212,175,55,0.70)",
            background: "rgba(212,175,55,0.08)",
            backdropFilter: "blur(8px)",
            boxShadow: [
              "0 0 18px rgba(212,175,55,0.45)",
              "0 0 36px rgba(212,175,55,0.22)",
              "inset 0 0 12px rgba(212,175,55,0.08)",
            ].join(", "),
          }}
          animate={{
            boxShadow: [
              "0 0 18px rgba(212,175,55,0.45), 0 0 36px rgba(212,175,55,0.22), inset 0 0 12px rgba(212,175,55,0.08)",
              "0 0 26px rgba(212,175,55,0.65), 0 0 52px rgba(212,175,55,0.32), inset 0 0 16px rgba(212,175,55,0.14)",
              "0 0 18px rgba(212,175,55,0.45), 0 0 36px rgba(212,175,55,0.22), inset 0 0 12px rgba(212,175,55,0.08)",
            ],
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.10 }}
        >
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown
              className="h-[18px] w-[18px]"
              style={{ color: "#D4AF37", strokeWidth: 2 }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── Floating search bar — 30% overlaps into next section ── */}
      <div className="absolute bottom-0 left-0 right-0 z-30 translate-y-[30%] px-6 sm:px-10">
        <SmartSearchBar />
      </div>
    </section>
  );
}
