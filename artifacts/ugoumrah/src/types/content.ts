/**
 * CMS-ready content shapes.
 *
 * Every section/component in this app renders from data matching these
 * interfaces. Today that data comes from local mock JSON in `src/data/`;
 * later it can come from a CMS or the API without changing any component.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CTAConfig {
  label: string;
  href: string;
}

export interface HeroContent {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: CTAConfig;
  secondaryCta?: CTAConfig;
}

export type IconName =
  | "hotel"
  | "plane"
  | "car"
  | "file-check"
  | "compass"
  | "users"
  | "bot"
  | "wallet"
  | "sparkles"
  | "accessibility"
  | "map-pin"
  | "shield-check"
  | "headset"
  | "globe"
  | "package"
  | "credit-card"
  | "calendar-check"
  | "heart";

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  href?: string;
}

export interface JourneyItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  duration: string;
  price: number;
  currency: string;
  rating: number;
  image: string;
  description: string;
  highlights: string[];
}

export interface HotelItem {
  id: string;
  slug: string;
  name: string;
  city: "Makkah" | "Madinah";
  distanceToHaram: string;
  rating: number;
  pricePerNight: number;
  currency: string;
  image: string;
  amenities: string[];
  description: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export interface AccessibilityItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

export interface FooterContent {
  groups: FooterLinkGroup[];
  copyright: string;
}

/** A single step in the 7-step pilgrim journey shown on the homepage. */
export interface JourneyStepItem {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: IconName;
  image: string;
}

/** "Explore Saudi Arabia" grid card. */
export interface CityHighlightItem {
  id: string;
  city: string;
  title: string;
  subtitle: string;
  tagline?: string;
  image: string;
  href: string;
  features?: string[];
}

/** Umrah+ destination cards (AlUla, Red Sea, Jeddah, Taif, Riyadh, ...). */
export interface DestinationItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  href: string;
}

/** Example exchange shown inside the AI Concierge chat mock. */
export interface ConciergeMessageItem {
  id: string;
  role: "user" | "assistant";
  text: string;
}

/** Static mock data for the hero's floating glass info card — no live APIs yet. */
export interface PilgrimInfoSnapshot {
  location: string;
  hijriDate: string;
  gregorianDate: string;
  weather: {
    tempC: number;
    condition: string;
    windKph: number;
    windDirection?: string;
  };
  prayerTimes: {
    name: string;
    time: string;
  }[];
  nextPrayer: string;
}

/** Quick-access icon link shown in the row below the hero search bar. */
export interface QuickLinkItem {
  id: string;
  label: string;
  subtitle: string;
  icon: IconName;
  href: string;
}

/** Trust/reassurance badge shown in the row above the footer. */
export interface TrustBadgeItem {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
}

/** Suggested quick-reply chip shown under the AI Concierge chat preview. */
export interface ConciergeQuickReply {
  id: string;
  label: string;
}

/** Mobile app download promo card content (App Store / Google Play). */
export interface AppPromoContent {
  title: string;
  description: string;
  screenshots: string[];
}
