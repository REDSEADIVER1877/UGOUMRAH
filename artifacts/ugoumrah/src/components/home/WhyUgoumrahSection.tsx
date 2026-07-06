import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionContainer } from "@/components/common/SectionContainer";
import type { StatItem } from "@/types/content";

interface WhyUgoumrahSectionProps {
  stats: StatItem[];
}

/** Minimal, editorial stats section — the "Why UGOUmrah" proof points. */
export function WhyUgoumrahSection({ stats }: WhyUgoumrahSectionProps) {
  return (
    <SectionContainer>
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Why UGOUmrah
        </span>
        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
          Trusted with journeys that matter
        </h2>
      </ScrollReveal>

      <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
        {stats.map((stat, index) => (
          <ScrollReveal key={stat.id} delay={index * 0.08}>
            <div className="flex flex-col items-center gap-2 text-center">
              <p className="font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                {stat.value}
              </p>
              <div className="h-px w-8 bg-[hsl(var(--heritage-gold))]" />
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionContainer>
  );
}
