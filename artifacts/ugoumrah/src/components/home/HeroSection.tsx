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
    // overflow visible so the search bar can straddle the bottom edge
    <section className="relative flex h-[100vh] min-h-[680px] w-full items-center">

      {/* ── Background container (overflow-hidden keeps image clipped) ── */}
      <div className="absolute inset-0 overflow-hidden">

        {/* Slow cinematic zoom — 35 seconds */}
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
              // reduce orange cast, boost contrast, slightly darker
              filter: "saturate(0.78) brightness(0.88) contrast(1.10) hue-rotate(8deg)",
            }}
          />
        </motion.div>

        {/* Layer 1 — Blue-hour tint, multiply blend */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,20,52,0.32) 0%, rgba(6,14,36,0.12) 45%, rgba(8,18,42,0.26) 100%)",
            mixBlendMode: "multiply",
          }}
        />

        {/* Layer 2 — Kaaba spotlight: brighten centre, darken towers/sides */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 45% 55% at 56% 58%, rgba(255,240,200,0.08) 0%, transparent 65%)",
          }}
        />

        {/* Layer 3 — Primary readability gradient (text side dark, image side open) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              "linear-gradient(95deg, rgba(8,16,26,0.94) 0%, rgba(8,16,26,0.52) 50%, rgba(8,16,26,0.10) 100%)",
              "linear-gradient(180deg, rgba(8,16,26,0.48) 0%, rgba(8,16,26,0.02) 35%, rgba(8,16,26,0.64) 100%)",
            ].join(", "),
          }}
        />

        {/* Layer 4 — Vignette: darken edges, keep centre bright */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 78% 78% at 50% 50%, transparent 32%, rgba(4,9,18,0.76) 100%)",
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-12 px-6 sm:px-10 pt-[72px]">

        {/* Left — text block, shifted 30px higher than center */}
        <div className="max-w-[600px] -mt-[50px]">

          {/* Eyebrow */}
          <motion.p
            className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "#D4AF37" }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            A Quieter Way to Journey
          </motion.p>

          {/* Headline — 8-10% larger, editorial line-height */}
          <motion.h1
            className="font-serif font-bold tracking-tight text-white"
            style={{
              fontSize: "clamp(54px, 6.4vw, 86px)",
              lineHeight: 1.10,
            }}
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

          {/* Subtitle — wider, generous line-height, more breathing room from headline */}
          <motion.p
            className="mt-8 text-[15.5px]"
            style={{
              color: "rgba(255,255,255,0.60)",
              maxWidth: "520px",
              lineHeight: 1.84,
            }}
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
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.40, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Primary — gold, lift on hover */}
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

            {/* Ghost CTA */}
            <motion.button
              type="button"
              className="inline-flex items-center gap-2.5 rounded-full border px-9 py-[15px] text-[14px] font-medium text-white"
              style={{
                background: "rgba(255,255,255,0.065)",
                borderColor: "rgba(255,255,255,0.20)",
                backdropFilter: "blur(10px)",
                transition: "background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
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

      {/* ── Scroll indicator — bottom centre ── */}
      <motion.div
        className="absolute bottom-[88px] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1.0, ease: "easeOut" }}
      >
        {/* Glowing line */}
        <motion.div
          className="w-px h-8 rounded-full"
          style={{
            background:
              "linear-gradient(to bottom, rgba(212,175,55,0.65) 0%, rgba(212,175,55,0.0) 100%)",
          }}
          animate={{ scaleY: [1, 0.55, 1], opacity: [0.65, 0.25, 0.65] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Chevron */}
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown
            className="h-[14px] w-[14px]"
            style={{ color: "rgba(212,175,55,0.65)", strokeWidth: 1.75 }}
          />
        </motion.div>
      </motion.div>

      {/* ── Floating search bar — straddles the bottom edge ── */}
      <div className="absolute bottom-0 left-0 right-0 z-30 translate-y-[46%] px-6 sm:px-10">
        <SmartSearchBar />
      </div>
    </section>
  );
}
