import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { PilgrimInfoCard } from "./PilgrimInfoCard";
import { Button } from "@/components/ui/button";
import { motionTokens } from "@/lib/design-tokens";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface HeroSectionProps {
  info: PilgrimInfoSnapshot;
}

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=85&w=2600&auto=format&fit=crop";

/**
 * Full-screen (100vh) cinematic hero matching the reference screenshot exactly:
 * – "A QUIETER WAY TO JOURNEY" eyebrow above the headline
 * – Left-aligned editorial headline (max-w-[720px]), 72px Playfair, gold accent word
 * – Gold filled CTA + ghost glass CTA
 * – Floating glass prayer/weather card on the right (PilgrimInfoCard)
 * – Dark navy gradient overlay (rgba(10,29,43) top→bottom)
 */
export function HeroSection({ info }: HeroSectionProps) {
  return (
    <section className="relative flex h-[100vh] w-full items-end overflow-hidden bg-[var(--home-bg-primary)] text-[var(--home-text-primary)]">
      {/* Background image with subtle Ken Burns */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.8, ease: motionTokens.ease.entrance }}
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Makkah Grand Mosque at sunset"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,29,43,.80) 0%, rgba(10,29,43,.45) 45%, rgba(10,29,43,.70) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 pb-28 sm:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          {/* Left — headline + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionTokens.duration.slow,
              delay: 0.15,
              ease: motionTokens.ease.entrance,
            }}
            className="max-w-[680px]"
          >
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: "var(--home-gold-primary)" }}
            >
              A Quieter Way to Journey
            </motion.p>

            <h1 className="font-serif text-[42px] font-bold leading-[1.08] tracking-tight text-white sm:text-[56px] lg:text-[68px]">
              A Journey
              <br />
              That Changes
              <br />
              <span style={{ color: "var(--home-gold-primary)" }}>
                Everything
              </span>
            </h1>

            <p
              className="mt-6 max-w-[440px] text-pretty font-sans text-[15px] leading-relaxed sm:text-[17px]"
              style={{ color: "rgba(255,255,255,0.68)" }}
            >
              Thoughtfully planned, personally cared for. Your Umrah journey,
              elevated with trust, comfort and spiritual connection.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="gap-2 rounded-[18px] border-0 px-7 text-[var(--home-bg-primary)] hover:opacity-90"
                style={{
                  background:
                    "linear-gradient(135deg, var(--home-gold-light), var(--home-gold-primary))",
                  boxShadow: "var(--home-shadow-gold)",
                }}
              >
                <Link href="/packages">
                  Plan My Umrah
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="ghost"
                size="lg"
                className="gap-2 rounded-[18px] border px-7 text-[var(--home-text-primary)] backdrop-blur-md hover:bg-white/10"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderColor: "rgba(255,255,255,0.20)",
                }}
              >
                <Link href="/about">
                  <Play className="h-4 w-4" />
                  Watch Experience
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right — floating glass info card */}
          <PilgrimInfoCard info={info} className="lg:mb-2 lg:shrink-0" />
        </div>
      </div>
    </section>
  );
}
