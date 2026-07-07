import { HeroSection } from "@/components/home/HeroSection";
import { QuickAccessNav } from "@/components/home/QuickAccessNav";
import { ExploreSaudiArabiaSection } from "@/components/home/ExploreSaudiArabiaSection";
import { AppAndConciergeSection } from "@/components/home/AppAndConciergeSection";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import citiesData from "@/data/cities.json";
import type { PilgrimInfoSnapshot, CityHighlightItem } from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;
const cities      = citiesData as CityHighlightItem[];

export default function Home() {
  return (
    <div style={{ background: "#08101a" }}>
      <HeroSection info={pilgrimInfo} />
      <QuickAccessNav />
      <ExploreSaudiArabiaSection cities={cities} />
      <AppAndConciergeSection />
    </div>
  );
}
