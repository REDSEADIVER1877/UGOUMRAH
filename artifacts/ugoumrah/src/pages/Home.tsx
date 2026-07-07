import { HeroSection } from "@/components/home/HeroSection";
import { SmartSearchBar } from "@/components/home/SmartSearchBar";
import { QuickLinksSection } from "@/components/home/QuickLinksSection";

import pilgrimInfoData from "@/data/pilgrim-info.json";
import quickLinksData from "@/data/quick-links.json";
import type { PilgrimInfoSnapshot, QuickLinkItem } from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;
const quickLinks = quickLinksData as QuickLinkItem[];

/**
 * Homepage — matches the reference screenshot exactly:
 * Header (Navbar, shared) → Hero (100vh, eyebrow + headline + CTAs + info card)
 * → Floating Search Bar (–48px overlap) → Quick Links row (8 items)
 */
export default function Home() {
  return (
    <div className="bg-[var(--home-bg-primary)]">
      <HeroSection info={pilgrimInfo} />
      <SmartSearchBar />
      <QuickLinksSection links={quickLinks} />
    </div>
  );
}
