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
  "https://images.unsplash.com/photo-1523151164408-6540213bd2c8?fm=jpg&q=85&w=2600&auto=format&fit=crop";

/**
 * Full-screen (100vh) cinematic hero per the exact reference: dark luxury
 * gradient overlay, left-aligned editorial headline (max-width 720px),
 * dual gold/glass CTAs, and a floating glass info card on the right
 * (prayer times / hijri date / weather / location).
 */
export function HeroSection({ info }: HeroSectionProps) {
  return (
    <section className="relative flex h-[100vh] w-full items-end overflow-hidden bg-[var(--home-bg-primary)] text-[var(--home-text-primary)]">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: motionTokens.ease.entrance }}
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Makkah skyline at night"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(10,29,43,.85) 0%, rgba(10,29,43,.55) 100%)" }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 pb-24 sm:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.slow, delay: 0.15, ease: motionTokens.ease.entrance }}
            className="max-w-[720px]"
          >
            <h1 className="font-serif text-[42px] font-bold leading-[1.1] tracking-tight text-white sm:text-[56px] lg:text-[72px]">
              A Journey
              <br />
              That Changes
              <br />
              <span style={{ color: "var(--home-gold-primary)" }}>Everything</span>
            </h1>
            <p
              className="mt-[48px] max-w-lg text-pretty font-sans text-[18px] sm:text-[22px]"
              style={{ color: "rgba(255,255,255,0.72)" }}
            >
              Thoughtfully planned, personally cared for. Your Umrah journey,
              elevated with trust, comfort and spiritual connection.
            </p>
            <div className="mt-[48px] flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="gap-2 rounded-[18px] border-0 text-[var(--home-bg-primary)] hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, var(--home-gold-light), var(--home-gold-primary))",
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
                className="gap-2 rounded-[18px] border text-[var(--home-text-primary)] backdrop-blur-md hover:bg-white/10"
                style={{ background: "rgba(255,255,255,0.06)", borderColor: "var(--home-border-light)" }}
              >
                <Link href="/about">
                  <Play className="h-4 w-4" />
                  Watch Experience
                </Link>
              </Button>
            </div>
          </motion.div>

          <PilgrimInfoCard info={info} className="lg:mb-2" />
        </div>
      </div>
    </section>
  );
}
