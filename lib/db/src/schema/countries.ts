import { pgTable, serial, text, boolean, integer, timestamp, doublePrecision, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cmsCountries = pgTable("cms_countries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  destinationId: integer("destination_id"),
  countryCode: text("country_code"),
  description: text("description"),
  imageUrl: text("image_url"),
  heroImages: jsonb("hero_images").default([]),
  flagUrl: text("flag_url"),
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
  allowedDomains: text("allowed_domains"),
  isFeatured: boolean("is_featured").default(false),
  isActive: boolean("is_active").default(true),
  status: text("status").default("draft"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const insertCountrySchema = createInsertSchema(cmsCountries).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertCountry = z.infer<typeof insertCountrySchema>;
export type Country = typeof cmsCountries.$inferSelect;
