import { useParams, Link } from "wouter";
import { Star, MapPin, Clock, Check } from "lucide-react";
import { SectionContainer } from "@/components/common/SectionContainer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CTABlock } from "@/components/common/CTABlock";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import packagesData from "@/data/packages.json";
import type { JourneyItem } from "@/types/content";

const packages = packagesData as JourneyItem[];

export default function PackageDetail() {
  const { slug } = useParams<{ slug: string }>();
  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <SectionContainer className="text-center">
        <h1 className="text-2xl font-bold">Package not found</h1>
        <p className="mt-2 text-muted-foreground">
          This package may have been removed or the link is incorrect.
        </p>
        <Button asChild className="mt-6">
          <Link href="/packages">Back to packages</Link>
        </Button>
      </SectionContainer>
    );
  }

  return (
    <div>
      <div className="relative h-64 w-full overflow-hidden bg-muted sm:h-96">
        <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
      </div>
      <SectionContainer>
        <ScrollReveal>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{pkg.title}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {pkg.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" /> {pkg.duration}
                </span>
                <Badge variant="secondary" className="gap-1">
                  <Star className="h-3 w-3 fill-primary text-primary" /> {pkg.rating.toFixed(1)}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">
                {pkg.currency} {pkg.price.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">per person</p>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-muted-foreground">{pkg.description}</p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pkg.highlights.map((highlight) => (
              <div key={highlight} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary" /> {highlight}
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button size="lg">Reserve this package</Button>
          </div>
        </ScrollReveal>
      </SectionContainer>
      <SectionContainer className="bg-muted/30">
        <CTABlock
          title="Not quite right?"
          description="Talk to our AI Concierge to customize this journey."
          primaryCta={{ label: "Ask the concierge", href: "/ai-concierge" }}
          secondaryCta={{ label: "Browse other packages", href: "/packages" }}
        />
      </SectionContainer>
    </div>
  );
}
