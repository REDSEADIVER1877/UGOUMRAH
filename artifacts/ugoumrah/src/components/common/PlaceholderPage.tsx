import { HeroContainer } from "./HeroContainer";
import { SectionContainer } from "./SectionContainer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { HeroContent, FeatureItem } from "@/types/content";
import { FeatureCard } from "./FeatureCard";

interface PlaceholderPageProps {
  hero: HeroContent;
  body?: string;
  relatedFeatures?: FeatureItem[];
}

/**
 * Shared shell for every route that doesn't have a bespoke design yet
 * (Transfers, Visa, Tours, Umrah+, Makkah, Madinah, AI Concierge, Pilgrim
 * Wallet, About, Contact, Dashboard...). Each of these renders the same
 * layout/nav/footer and pulls its copy from mock JSON — no page invents its
 * own one-off markup, so swapping in real designs later only means adding a
 * dedicated component and pointing the route at it.
 */
export function PlaceholderPage({ hero, body, relatedFeatures }: PlaceholderPageProps) {
  return (
    <div>
      <HeroContainer content={hero} />
      {body && (
        <SectionContainer>
          <ScrollReveal>
            <p className="mx-auto max-w-3xl text-center text-muted-foreground">{body}</p>
          </ScrollReveal>
        </SectionContainer>
      )}
      {relatedFeatures && relatedFeatures.length > 0 && (
        <SectionContainer className="bg-muted/30">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedFeatures.map((feature, index) => (
              <ScrollReveal key={feature.id} delay={index * 0.06}>
                <FeatureCard feature={feature} />
              </ScrollReveal>
            ))}
          </div>
        </SectionContainer>
      )}
    </div>
  );
}
