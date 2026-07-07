import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { PilgrimInfoCard } from "./PilgrimInfoCard";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface HeroSectionProps {
  info: PilgrimInfoSnapshot;
}

export function HeroSection({ info }: HeroSectionProps) {
  return (
    <section className="relative flex h-[100vh] min-h-[660px] w-full items-center overflow-hidden">

      {/* Background — slow cinematic zoom */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 8.0, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <img
          src="/hero-makkah.png"
          alt="Makkah Grand Mosque"
          className="h-full w-full object-cover object-center"
          draggable={false}
          style={{
            filter: "saturate(0.82) brightness(0.90) contrast(1.08)",
          }}
        />
      </motion.div>

      {/* Colour-grading layers */}

      {/* 1. Blue-hour atmospheric tint — cools the warm orange tones */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,22,48,0.28) 0%, rgba(6,14,32,0.10) 50%, rgba(6,14,32,0.22) 100%)",
          mixBlendMode: "multiply",
        }}
      />

      {/* 2. Primary readability gradient — left dark, right fades */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: [
            "linear-gradient(95deg, rgba(8,16,26,0.92) 0%, rgba(8,16,26,0.54) 52%, rgba(8,16,26,0.14) 100%)",
            "linear-gradient(180deg, rgba(8,16,26,0.52) 0%, rgba(8,16,26,0.04) 38%, rgba(8,16,26,0.68) 100%)",
          ].join(", "),
        }}
      />

      {/* 3. Vignette — darkens edges, keeps centre bright */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 36%, rgba(4,9,18,0.72) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-12 px-6 sm:px-10 pt-[60px]">

        {/* Left — text block, shifted 40px higher */}
        <div className="max-w-[600px] -mt-10">

          {/* Eyebrow */}
          <motion.p
            className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "#D4AF37" }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.10, ease: [0.22, 1, 0.36, 1] }}
          >
            A Quieter Way to Journey
          </motion.p>

          {/* Headline — ~10% larger, editorial line-height */}
          <motion.h1
            className="font-serif font-bold tracking-tight text-white"
            style={{
              fontSize: "clamp(50px, 6vw, 80px)",
              lineHeight: 1.09,
            }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            A Journey
            <br />
            That Changes
            <br />
            <span style={{ color: "#D4AF37" }}>Everything</span>
          </motion.h1>

          {/* Subtitle — wider, more generous line-height */}
          <motion.p
            className="mt-6 text-[15.5px]"
            style={{
              color: "rgba(255,255,255,0.62)",
              maxWidth: "520px",
              lineHeight: 1.82,
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.60, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            Thoughtfully planned, personally cared for.
            <br />
            Your Umrah journey, elevated with trust,
            <br />
            comfort and spiritual connection.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Primary CTA */}
            <motion.div
              whileHover={{ y: -2, scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
            >
              <Link
                href="/packages"
                className="inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-[14px] font-semibold"
                style={{
                  background: "linear-gradient(135deg,#f3c969,#d4af37)",
                  color: "#08101a",
                  boxShadow: "0 6px 28px rgba(212,175,55,0.42)",
                  transition: "box-shadow 0.22s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 8px 36px rgba(212,175,55,0.62), 0 0 0 1px rgba(243,201,105,0.30)";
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
              className="inline-flex items-center gap-2.5 rounded-full border px-8 py-4 text-[14px] font-medium text-white backdrop-blur-md"
              style={{
                background: "rgba(255,255,255,0.065)",
                borderColor: "rgba(255,255,255,0.20)",
                transition: "background 0.22s ease, border-color 0.22s ease",
              }}
              whileHover={{ y: -2, scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.12)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(255,255,255,0.32)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.065)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "rgba(255,255,255,0.20)";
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
    </section>
  );
}
