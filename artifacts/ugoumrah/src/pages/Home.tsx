import { HeroSection } from "@/components/home/HeroSection";
import { QuickAccessNav } from "@/components/home/QuickAccessNav";
import pilgrimInfoData from "@/data/pilgrim-info.json";
import type { PilgrimInfoSnapshot } from "@/types/content";

const pilgrimInfo = pilgrimInfoData as PilgrimInfoSnapshot;

export default function Home() {
  return (
    <div style={{ background: "#08101a" }}>
      <HeroSection info={pilgrimInfo} />
      <QuickAccessNav />
    </div>
  );
}
