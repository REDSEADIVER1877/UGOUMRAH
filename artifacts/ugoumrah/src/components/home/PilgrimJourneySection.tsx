import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionContainer } from "@/components/common/SectionContainer";
import { iconMap } from "@/lib/icon-map";
import type { JourneyStepItem } from "@/types/content";

interface PilgrimJourneySectionProps {
  steps: JourneyStepItem[];
}

/** Seven-step horizontal "Pilgrim Journey" — plan through return home. */
export function PilgrimJourneySection({ steps }: PilgrimJourneySectionProps) {
  return (
    <SectionContainer className="bg-secondary/40">
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          The Pilgrim Journey
        </span>
        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
          One journey, seven quiet steps
        </h2>
      </ScrollReveal>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {steps.map((step, index) => {
          const Icon = iconMap[step.icon];
          return (
            <ScrollReveal key={step.id} delay={index * 0.06}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-card-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-32 w-full overflow-hidden">
                  <img
                    src={step.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(205_62%_10%)]/70 to-transparent" />
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-medium text-white backdrop-blur-md">
                    {step.step}
                  </span>
                  <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[hsl(var(--heritage-gold))]/90 text-[hsl(205_62%_10%)]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-4">
                  <h3 className="font-serif text-base font-medium">{step.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionContainer>
  );
}
