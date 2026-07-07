import { HeroSection } from "@/components/home/HeroSection";
import { SmartSearchBar } from "@/components/home/SmartSearchBar";
import { QuickLinksSection } from "@/components/home/QuickLinksSection";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import quickLinksData from "@/data/quick-links.json";
import type { PilgrimInfoSnapshot, QuickLinkItem } from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;
const quickLinks = quickLinksData as QuickLinkItem[];

export default function Home() {
  return (
    <div style={{ background: "#08101a" }}>
      <HeroSection info={pilgrimInfo} />
      <SmartSearchBar />
      <QuickLinksSection links={quickLinks} />
    </div>
  );
}
