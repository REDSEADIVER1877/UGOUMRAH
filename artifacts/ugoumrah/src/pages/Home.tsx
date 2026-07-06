import { HeroSection } from "@/components/home/HeroSection";
import { PilgrimJourneySection } from "@/components/home/PilgrimJourneySection";
import { FeaturedPackagesSection } from "@/components/home/FeaturedPackagesSection";
import { DiscoverCitiesSection } from "@/components/home/DiscoverCitiesSection";
import { UmrahPlusSection } from "@/components/home/UmrahPlusSection";
import { AIConciergeSection } from "@/components/home/AIConciergeSection";
import { AccessibilitySection } from "@/components/home/AccessibilitySection";
import { WhyUgoumrahSection } from "@/components/home/WhyUgoumrahSection";

import pilgrimInfoData from "@/data/pilgrim-info.json";
import journeyStepsData from "@/data/journey-steps.json";
import packagesData from "@/data/packages.json";
import citiesData from "@/data/cities.json";
import destinationsData from "@/data/destinations.json";
import conciergeData from "@/data/concierge.json";
import accessibilityData from "@/data/accessibility.json";
import statsData from "@/data/stats.json";

import type {
  PilgrimInfoSnapshot,
  JourneyStepItem,
  JourneyItem,
  CityHighlightItem,
  DestinationItem,
  ConciergeMessageItem,
  AccessibilityItem,
  StatItem,
} from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;
const journeySteps = journeyStepsData as JourneyStepItem[];
const packages = packagesData as JourneyItem[];
const cities = citiesData as CityHighlightItem[];
const destinations = destinationsData as DestinationItem[];
const conciergeMessages = conciergeData as ConciergeMessageItem[];
const accessibility = accessibilityData as AccessibilityItem[];
const stats = statsData as StatItem[];

export default function Home() {
  return (
    <div>
      <HeroSection info={pilgrimInfo} />
      <PilgrimJourneySection steps={journeySteps} />
      <FeaturedPackagesSection packages={packages} />
      <DiscoverCitiesSection cities={cities} />
      <UmrahPlusSection destinations={destinations} />
      <AIConciergeSection messages={conciergeMessages} />
      <AccessibilitySection items={accessibility} />
      <WhyUgoumrahSection stats={stats} />
    </div>
  );
}
