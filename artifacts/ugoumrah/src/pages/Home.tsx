import { HeroSection } from "@/components/home/HeroSection";
import { SmartSearchBar } from "@/components/home/SmartSearchBar";
import { QuickLinksSection } from "@/components/home/QuickLinksSection";
import { ExploreSaudiArabiaSection } from "@/components/home/ExploreSaudiArabiaSection";
import { AppAndConciergeSection } from "@/components/home/AppAndConciergeSection";
import { TrustBadgesSection } from "@/components/home/TrustBadgesSection";

import pilgrimInfoData from "@/data/pilgrim-info.json";
import quickLinksData from "@/data/quick-links.json";
import citiesData from "@/data/cities.json";
import appPromoData from "@/data/app-promo.json";
import conciergeData from "@/data/concierge.json";
import conciergeQuickRepliesData from "@/data/concierge-quick-replies.json";
import trustBadgesData from "@/data/trust-badges.json";

import type {
  PilgrimInfoSnapshot,
  QuickLinkItem,
  CityHighlightItem,
  AppPromoContent,
  ConciergeMessageItem,
  ConciergeQuickReply,
  TrustBadgeItem,
} from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;
const quickLinks = quickLinksData as QuickLinkItem[];
const cities = citiesData as CityHighlightItem[];
const appPromo = appPromoData as AppPromoContent;
const conciergeMessages = conciergeData as ConciergeMessageItem[];
const conciergeQuickReplies = conciergeQuickRepliesData as ConciergeQuickReply[];
const trustBadges = trustBadgesData as TrustBadgeItem[];

/**
 * Homepage — matches the approved cinematic reference mockup exactly.
 * Section order (do not change): Hero (+ floating info card) → floating
 * search bar → quick links → Explore Saudi Arabia → App + AI Concierge →
 * trust badges. Header/Footer render from the shared PageLayout shell.
 */
export default function Home() {
  return (
    <div className="bg-[var(--home-bg-primary)]">
      <HeroSection info={pilgrimInfo} />
      <SmartSearchBar />
      <QuickLinksSection links={quickLinks} />
      <ExploreSaudiArabiaSection cities={cities} />
      <AppAndConciergeSection appPromo={appPromo} messages={conciergeMessages} quickReplies={conciergeQuickReplies} />
      <TrustBadgesSection badges={trustBadges} />
    </div>
  );
}
