import { HeroSection } from "@/components/home/HeroSection";
import { SmartSearchBar } from "@/components/home/SmartSearchBar";

import pilgrimInfoData from "@/data/pilgrim-info.json";
import type { PilgrimInfoSnapshot } from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;

/**
 * Homepage — Phase 1 of the exact luxury reference build. Only the Header
 * (shared Navbar), Hero, and floating Smart Search bar are built so far,
 * per explicit instruction to build one section at a time and wait for
 * approval before continuing below the hero. Do not add further sections
 * here until asked. Header/Footer render from the shared PageLayout shell.
 */
export default function Home() {
  return (
    <div className="bg-[var(--home-bg-primary)]">
      <HeroSection info={pilgrimInfo} />
      <SmartSearchBar />
    </div>
  );
}
