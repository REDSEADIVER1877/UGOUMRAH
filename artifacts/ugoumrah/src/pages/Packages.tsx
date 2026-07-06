import { HeroContainer } from "@/components/common/HeroContainer";
import { SectionContainer } from "@/components/common/SectionContainer";
import { JourneyCard } from "@/components/common/JourneyCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import packagesData from "@/data/packages.json";
import type { JourneyItem } from "@/types/content";

const packages = packagesData as JourneyItem[];

export default function Packages() {
  return (
    <div>
      <HeroContainer
        content={{
          eyebrow: "Umrah Packages",
          title: "Find the journey that fits you",
          subtitle: "All-inclusive packages covering flights, hotels, transfers, and visas.",
        }}
      />
      <SectionContainer>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <ScrollReveal key={pkg.id} delay={index * 0.05}>
              <JourneyCard journey={pkg} />
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>
    </div>
  );
}
