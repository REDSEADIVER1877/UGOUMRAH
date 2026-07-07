import { pgTable, serial, text, boolean, integer, timestamp, jsonb, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cmsPackages = pgTable("cms_packages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  code: text("code"),
  description: text("description"),
  imageUrl: text("image_url"),
  packageType: text("package_type").default("standard"),
  durationDays: integer("duration_days").default(1),
  durationNights: integer("duration_nights").default(0),
  departureCity: text("departure_city"),
  makkahNights: integer("makkah_nights").default(0),
  madinahNights: integer("madinah_nights").default(0),
  basePrice: doublePrecision("base_price"),
  b2bPrice: doublePrecision("b2b_price"),
  currency: text("currency").default("SAR"),
  makkahHotelId: integer("makkah_hotel_id"),
  madinahHotelId: integer("madinah_hotel_id"),
  tourId: integer("tour_id"),
  highlights: text("highlights"),
  pricingTiers: jsonb("pricing_tiers").default([]),
  isFeatured: boolean("is_featured").default(false),
  isActive: boolean("is_active").default(true),
  status: text("status").default("draft"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const cmsPackageInclusions = pgTable("cms_package_inclusions", {
  id: serial("id").primaryKey(),
  packageId: integer("package_id").notNull(),
  text: text("text").notNull(),
  type: text("type").default("inclusion"),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const insertPackageSchema = createInsertSchema(cmsPackages).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPackageInclusionSchema = createInsertSchema(cmsPackageInclusions).omit({ id: true, createdAt: true });

export type InsertPackage = z.infer<typeof insertPackageSchema>;
export type Package = typeof cmsPackages.$inferSelect;
export type PackageInclusion = typeof cmsPackageInclusions.$inferSelect;
