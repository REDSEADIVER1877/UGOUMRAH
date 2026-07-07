import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { PilgrimInfoCard } from "./PilgrimInfoCard";
import { motionTokens } from "@/lib/design-tokens";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface HeroSectionProps {
  info: PilgrimInfoSnapshot;
}

export function HeroSection({ info }: HeroSectionProps) {
  return (
    <section className="relative flex h-[100vh] min-h-[640px] w-full items-center overflow-hidden">
      {/* Background photo */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.0, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <img
          src="/hero-makkah.png"
          alt="Makkah Grand Mosque"
          className="h-full w-full object-cover object-center"
          draggable={false}
        />
      </motion.div>

      {/* Multi-directional gradient overlay — keeps left dark for readability */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "linear-gradient(90deg, rgba(8,16,26,0.88) 0%, rgba(8,16,26,0.52) 55%, rgba(8,16,26,0.18) 100%)",
            "linear-gradient(180deg, rgba(8,16,26,0.60) 0%, rgba(8,16,26,0.10) 40%, rgba(8,16,26,0.65) 100%)",
          ].join(", "),
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-12 px-6 sm:px-10 pt-[68px]">

        {/* Left — text */}
        <motion.div
          className="max-w-[580px]"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: motionTokens.ease.entrance }}
        >
          {/* Eyebrow */}
          <motion.p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em]"
            style={{ color: "#D4AF37" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            A Quieter Way to Journey
          </motion.p>

          {/* Headline */}
          <h1
            className="font-serif font-bold leading-[1.06] tracking-tight text-white"
            style={{ fontSize: "clamp(44px, 5.5vw, 72px)" }}
          >
            A Journey
            <br />
            That Changes
            <br />
            <span style={{ color: "#D4AF37" }}>Everything</span>
          </h1>

          {/* Subtitle */}
          <p
            className="mt-5 max-w-[420px] text-[15px] leading-relaxed sm:text-[16px]"
            style={{ color: "rgba(255,255,255,0.66)" }}
          >
            Thoughtfully planned, personally cared for.
            <br />
            Your Umrah journey, elevated with trust,
            <br />
            comfort and spiritual connection.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold transition-transform hover:scale-[1.03]"
              style={{
                background: "linear-gradient(135deg,#f3c969,#d4af37)",
                color: "#08101a",
                boxShadow: "0 6px 24px rgba(212,175,55,0.40)",
              }}
            >
              Plan My Umrah
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              className="inline-flex items-center gap-2.5 rounded-full border px-7 py-3.5 text-[14px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10"
              style={{ background: "rgba(255,255,255,0.07)", borderColor: "rgba(255,255,255,0.22)" }}
            >
              <Play className="h-3.5 w-3.5" />
              Watch Experience
            </button>
          </div>
        </motion.div>

        {/* Right — glass info card */}
        <div className="hidden lg:block">
          <PilgrimInfoCard info={info} />
        </div>
      </div>
    </section>
  );
}
