import { HeroContainer } from "@/components/common/HeroContainer";
import { SectionContainer } from "@/components/common/SectionContainer";
import { SearchContainer } from "@/components/common/SearchContainer";
import { FeatureCard } from "@/components/common/FeatureCard";
import { JourneyCard } from "@/components/common/JourneyCard";
import { StatisticsBlock } from "@/components/common/StatisticsBlock";
import { TestimonialCard } from "@/components/common/TestimonialCard";
import { AccessibilityCard } from "@/components/common/AccessibilityCard";
import { CTABlock } from "@/components/common/CTABlock";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

import featuresData from "@/data/features.json";
import packagesData from "@/data/packages.json";
import statsData from "@/data/stats.json";
import testimonialsData from "@/data/testimonials.json";
import accessibilityData from "@/data/accessibility.json";
import type {
  FeatureItem,
  JourneyItem,
  StatItem,
  TestimonialItem,
  AccessibilityItem,
} from "@/types/content";

const features = featuresData as FeatureItem[];
const packages = packagesData as JourneyItem[];
const stats = statsData as StatItem[];
const testimonials = testimonialsData as TestimonialItem[];
const accessibility = accessibilityData as AccessibilityItem[];

export default function Home() {
  return (
    <div>
      <HeroContainer
        content={{
          eyebrow: "Trusted by pilgrims worldwide",
          title: "Every step of your Umrah journey, in one place",
          subtitle:
            "Packages, hotels, flights, transfers, visas, and a personal AI concierge — planned and managed from a single platform.",
        }}
      >
        <SearchContainer />
      </HeroContainer>

      <SectionContainer>
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Everything you need, end to end
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            A full suite of services designed around the pilgrim experience.
          </p>
        </ScrollReveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.id} delay={index * 0.05}>
              <FeatureCard feature={feature} />
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="bg-muted/30">
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold tracking-tight">Popular packages</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Curated journeys spanning both holy cities.
          </p>
        </ScrollReveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, index) => (
            <ScrollReveal key={pkg.id} delay={index * 0.05}>
              <JourneyCard journey={pkg} />
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer>
        <StatisticsBlock stats={stats} />
      </SectionContainer>

      <SectionContainer className="bg-muted/30">
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Journeys made accessible
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {accessibility.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.06}>
              <AccessibilityCard item={item} />
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer>
        <ScrollReveal>
          <h2 className="text-center text-3xl font-bold tracking-tight">What pilgrims say</h2>
        </ScrollReveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.id} delay={index * 0.08}>
              <TestimonialCard testimonial={testimonial} />
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer>
        <CTABlock
          title="Ready to plan your Umrah?"
          description="Get a personalized itinerary in minutes with our AI Concierge."
          primaryCta={{ label: "Start planning", href: "/ai-concierge" }}
          secondaryCta={{ label: "Browse packages", href: "/packages" }}
        />
      </SectionContainer>
    </div>
  );
}
