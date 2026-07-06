/**
 * Global design system tokens.
 *
 * Colors, radius, and typography scale live in `src/index.css` as CSS custom
 * properties (source of truth for Tailwind). This file holds the tokens that
 * are more naturally consumed from JS/TS — breakpoints, spacing scale,
 * container widths, and motion timing — so features and components reference
 * one shared contract instead of hardcoding magic numbers.
 */

export const breakpoints = {
  mobile: 0,
  tablet: 768,
  laptop: 1024,
  desktop: 1280,
} as const;

export type Breakpoint = keyof typeof breakpoints;

/** 4px base spacing scale (matches Tailwind's default spacing unit). */
export const spacing = {
  xs: "0.5rem",
  sm: "1rem",
  md: "1.5rem",
  lg: "2rem",
  xl: "3rem",
  "2xl": "4rem",
  "3xl": "6rem",
} as const;

export const containerMaxWidth = "80rem";

export const gridColumns = {
  mobile: 4,
  tablet: 8,
  desktop: 12,
} as const;

/** Shared Framer Motion timing so every component animates consistently. */
export const motionTokens = {
  duration: {
    fast: 0.2,
    base: 0.35,
    slow: 0.6,
  },
  ease: {
    standard: [0.4, 0, 0.2, 1] as [number, number, number, number],
    entrance: [0, 0, 0.2, 1] as [number, number, number, number],
    exit: [0.4, 0, 1, 1] as [number, number, number, number],
  },
  viewportMargin: "-80px",
} as const;

export type ThemeName = "light" | "dark" | "brand";
