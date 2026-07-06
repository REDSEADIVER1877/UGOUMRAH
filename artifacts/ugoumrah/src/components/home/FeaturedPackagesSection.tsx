import { Link } from "wouter";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionContainer } from "@/components/common/SectionContainer";
import { Button } from "@/components/ui/button";
import type { JourneyItem } from "@/types/content";

interface FeaturedPackagesSectionProps {
  packages: JourneyItem[];
}

/** Editorial package cards — restrained on price, focused on the experience. */
export function FeaturedPackagesSection({ packages }: FeaturedPackagesSectionProps) {
  return (
    <SectionContainer>
      <ScrollReveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Featured Journeys
          </span>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            Curated for those who notice details
          </h2>
        </div>
        <Button asChild variant="outline" size="lg" className="gap-2">
          <Link href="/packages">
            View all packages
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((pkg, index) => (
          <ScrollReveal key={pkg.id} delay={index * 0.07}>
            <Link href={`/packages/${pkg.slug}`} className="group block h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-card-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(205_62%_10%)]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-serif text-lg font-medium leading-tight">{pkg.title}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-white/75">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {pkg.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {pkg.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <p className="line-clamp-2 text-sm text-muted-foreground">{pkg.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-sm text-muted-foreground">From</span>
                    <span className="font-serif text-lg font-medium text-foreground">
                      {pkg.currency} {pkg.price.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </SectionContainer>
  );
}
