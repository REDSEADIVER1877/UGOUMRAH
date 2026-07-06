import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { motionTokens } from "@/lib/design-tokens";
import { Button } from "@/components/ui/button";
import type { CityHighlightItem } from "@/types/content";

interface DiscoverCitiesSectionProps {
  cities: CityHighlightItem[];
}

/** Full-bleed split-screen Makkah / Madinah discovery section. */
export function DiscoverCitiesSection({ cities }: DiscoverCitiesSectionProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      {cities.map((city) => (
        <motion.div
          key={city.id}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: motionTokens.viewportMargin }}
          transition={{ duration: motionTokens.duration.slow, ease: motionTokens.ease.entrance }}
          className="group relative flex min-h-[32rem] items-end overflow-hidden"
        >
          <img
            src={city.image}
            alt={city.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[hsl(205_62%_6%)]/90 via-[hsl(205_62%_8%)]/20 to-transparent" />
          <div className="relative z-10 flex flex-col gap-4 p-8 text-white sm:p-12 lg:p-16">
            <span className="text-xs uppercase tracking-[0.25em] text-white/60">Discover</span>
            <h3 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              {city.title}
            </h3>
            <p className="max-w-md text-pretty text-white/75">{city.description}</p>
            <Button asChild variant="secondary" size="lg" className="mt-2 w-fit gap-2 bg-white/10 text-white border-white/25 backdrop-blur-md hover:bg-white/20">
              <Link href={city.cta.href}>
                {city.cta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      ))}
    </section>
  );
}
