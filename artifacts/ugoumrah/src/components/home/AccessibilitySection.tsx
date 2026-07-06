import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionContainer } from "@/components/common/SectionContainer";
import { iconMap } from "@/lib/icon-map";
import type { AccessibilityItem } from "@/types/content";

interface AccessibilitySectionProps {
  items: AccessibilityItem[];
}

/** Accessibility commitments, styled to match the luxury card language. */
export function AccessibilitySection({ items }: AccessibilitySectionProps) {
  return (
    <SectionContainer className="bg-secondary/40">
      <ScrollReveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Accessibility
        </span>
        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
          Every pilgrim, welcomed with care
        </h2>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {items.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <ScrollReveal key={item.id} delay={index * 0.08}>
              <div className="flex h-full flex-col items-start gap-4 rounded-[1.75rem] border border-card-border/60 bg-card p-7 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--heritage-gold))]/15 text-[hsl(var(--heritage-gold))]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-serif text-lg font-medium">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionContainer>
  );
}
