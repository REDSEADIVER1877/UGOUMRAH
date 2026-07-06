import { motion } from "framer-motion";
import { PilgrimInfoCard } from "./PilgrimInfoCard";
import { SmartSearchBar } from "./SmartSearchBar";
import { Container } from "@/components/common/Container";
import { motionTokens } from "@/lib/design-tokens";
import type { PilgrimInfoSnapshot } from "@/types/content";

interface HeroSectionProps {
  info: PilgrimInfoSnapshot;
}

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1523151164408-6540213bd2c8?fm=jpg&q=85&w=2600&auto=format&fit=crop";

/**
 * Full-screen cinematic hero: golden-hour Masjid an-Nabawi image, dark
 * gradient scrim for legibility, headline, Smart Search bar, and a floating
 * glass info card (prayer times / weather / hijri date / location).
 */
export function HeroSection({ info }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[hsl(var(--charcoal))] text-white">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: motionTokens.ease.entrance }}
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Al-Masjid an-Nabawi at golden hour, Madinah"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(205_62%_6%)] via-[hsl(205_60%_8%)]/60 to-[hsl(205_62%_10%)]/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(205_62%_6%)]/50 via-transparent to-transparent" />

      <Container className="relative z-10 flex flex-col gap-10 pb-20 pt-40 sm:pb-28">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.slow, delay: 0.15, ease: motionTokens.ease.entrance }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/80 backdrop-blur-md">
              A quieter way to journey
            </span>
            <h1 className="mt-6 text-balance font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Every step of your Umrah,
              <span className="block text-[hsl(var(--heritage-gold))]">held with care.</span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-lg text-white/75">
              Packages, hotels, transfers, and a personal AI concierge —
              orchestrated into one calm, considered journey to the holy cities.
            </p>
          </motion.div>

          <PilgrimInfoCard info={info} className="lg:mb-2" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.duration.slow, delay: 0.55, ease: motionTokens.ease.entrance }}
        >
          <SmartSearchBar />
        </motion.div>
      </Container>
    </section>
  );
}
