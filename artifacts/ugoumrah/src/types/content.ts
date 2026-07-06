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
  | "globe";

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
