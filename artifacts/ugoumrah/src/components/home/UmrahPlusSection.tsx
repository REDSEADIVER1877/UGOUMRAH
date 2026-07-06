import { Link } from "wouter";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionContainer } from "@/components/common/SectionContainer";
import type { DestinationItem } from "@/types/content";

interface UmrahPlusSectionProps {
  destinations: DestinationItem[];
}

/** Umrah+ destination strip — AlUla, Red Sea, Jeddah, Taif, Riyadh. */
export function UmrahPlusSection({ destinations }: UmrahPlusSectionProps) {
  return (
    <SectionContainer>
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Umrah+
        </span>
        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
          Extend the journey through Saudi Arabia
        </h2>
        <p className="mt-3 text-muted-foreground">
          Add a few unhurried days before or after your Umrah.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {destinations.map((destination, index) => (
          <ScrollReveal key={destination.id} delay={index * 0.06}>
            <Link href={destination.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] shadow-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-xl">
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(205_62%_8%)]/85 via-[hsl(205_62%_8%)]/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-serif text-lg font-medium">{destination.name}</p>
                  <p className="mt-0.5 text-xs text-white/70">{destination.tagline}</p>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </SectionContainer>
  );
}
