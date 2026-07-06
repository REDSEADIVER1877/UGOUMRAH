import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { PilgrimInfoCard } from "./PilgrimInfoCard";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { motionTokens } from "@/lib/design-tokens";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface HeroSectionProps {
  info: PilgrimInfoSnapshot;
}

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1523151164408-6540213bd2c8?fm=jpg&q=85&w=2600&auto=format&fit=crop";

/**
 * Full-screen cinematic hero: night skyline over the Haram, dark gradient
 * scrim for legibility, headline, dual CTAs, and a floating glass info card
 * (prayer times / weather / hijri date / location).
 */
export function HeroSection({ info }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[var(--home-bg-primary)] text-[var(--home-text-primary)]">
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
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--home-bg-primary)] via-[var(--home-bg-primary)]/60 to-[var(--home-bg-primary)]/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--home-bg-primary)]/60 via-transparent to-transparent" />

      <Container className="relative z-10 flex flex-col gap-10 pb-16 pt-40 sm:pb-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.slow, delay: 0.15, ease: motionTokens.ease.entrance }}
            className="max-w-2xl"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.25em] backdrop-blur-md"
              style={{ borderColor: "var(--home-border-light)", background: "rgba(255,255,255,0.06)", color: "var(--home-text-secondary)" }}
            >
              A quieter way to journey
            </span>
            <h1 className="mt-6 text-balance font-serif text-[42px] font-medium leading-[1.1] tracking-tight sm:text-[56px] lg:text-[64px]">
              A Journey
              <br />
              That Changes
              <br />
              <span style={{ color: "var(--home-gold-primary)" }}>Everything</span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-[18px] text-[var(--home-text-secondary)]">
              Thoughtfully planned, personally cared for. Your Umrah journey,
              elevated with trust, comfort and spiritual connection.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="gap-2 rounded-full border-0 text-[var(--home-bg-primary)] hover:opacity-90"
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
                className="gap-2 rounded-full border text-[var(--home-text-primary)] hover:bg-white/10"
                style={{ borderColor: "var(--home-border-light)" }}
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
      </Container>
    </section>
  );
}
