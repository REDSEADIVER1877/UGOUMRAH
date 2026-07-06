import { useRef } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/common/Container";
import type { CityHighlightItem } from "@/types/content";

interface ExploreSaudiArabiaSectionProps {
  cities: CityHighlightItem[];
}

/** Horizontally scrollable "Explore Saudi Arabia" destination carousel. */
export function ExploreSaudiArabiaSection({ cities }: ExploreSaudiArabiaSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollBy(amount: number) {
    trackRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section id="explore-saudi-arabia" className="bg-[var(--home-bg-primary)] py-16 sm:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <ScrollReveal>
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--home-text-muted)]">
              Explore Saudi Arabia
            </span>
            <h2 className="mt-3 font-serif text-[36px] font-medium tracking-tight text-[var(--home-text-primary)]">
              Sacred Places. Timeless Journeys.
            </h2>
          </ScrollReveal>
          <div className="flex items-center gap-3">
            <Link
              href="/umrah-plus"
              className="hidden items-center gap-1 text-sm text-[var(--home-text-secondary)] hover:text-[var(--home-gold-primary)] sm:flex"
            >
              View all destinations
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => scrollBy(-360)}
              aria-label="Scroll left"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:bg-white/10"
              style={{ borderColor: "var(--home-border-light)", color: "var(--home-text-primary)" }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(360)}
              aria-label="Scroll right"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:bg-white/10"
              style={{ borderColor: "var(--home-border-light)", color: "var(--home-text-primary)" }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-8 flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {cities.map((city) => (
            <Link
              key={city.id}
              href={city.href}
              className="group relative h-80 w-64 shrink-0 overflow-hidden rounded-[24px] border"
              style={{ borderColor: "var(--home-border-glass)", scrollSnapAlign: "start" }}
            >
              <img
                src={city.image}
                alt={city.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--home-bg-primary)] via-[var(--home-bg-primary)]/10 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-[var(--home-text-primary)]">
                <h3 className="font-serif text-2xl font-medium">{city.title}</h3>
                <p className="text-sm text-[var(--home-text-secondary)]">{city.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
