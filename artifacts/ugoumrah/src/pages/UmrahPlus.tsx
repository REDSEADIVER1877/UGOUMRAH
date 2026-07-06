import { PlaceholderPage } from "@/components/common/PlaceholderPage";
import accessibilityData from "@/data/accessibility.json";
import type { FeatureItem, AccessibilityItem } from "@/types/content";

const accessibility = accessibilityData as AccessibilityItem[];
const relatedFeatures: FeatureItem[] = accessibility.map((item) => ({
  id: item.id,
  title: item.title,
  description: item.description,
  icon: item.icon,
}));

export default function UmrahPlus() {
  return (
    <PlaceholderPage
      hero={{
        eyebrow: "Umrah+",
        title: "Extra support for every pilgrim",
        subtitle: "Accessibility services, medical support, and dedicated care for special needs.",
      }}
      body="This page is a structural placeholder. Umrah+ services will be fully designed and connected to real support providers in a later phase."
      relatedFeatures={relatedFeatures}
    />
  );
}
