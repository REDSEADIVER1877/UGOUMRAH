import { HeroSection } from "@/components/home/HeroSection";
import { QuickLinksSection } from "@/components/home/QuickLinksSection";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import quickLinksData from "@/data/quick-links.json";
import type { PilgrimInfoSnapshot, QuickLinkItem } from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;
const quickLinks = quickLinksData as QuickLinkItem[];

export default function Home() {
  return (
    <div style={{ background: "#08101a" }}>
      {/* Hero — search bar floats out of its bottom edge */}
      <HeroSection info={pilgrimInfo} />

      {/* Push content down to clear the floating search bar (~half its height ~44px + gap) */}
      <div className="pt-[88px]">
        <QuickLinksSection links={quickLinks} />
      </div>
    </div>
  );
}
