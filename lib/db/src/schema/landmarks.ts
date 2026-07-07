import { pgTable, serial, text, boolean, timestamp, doublePrecision, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cmsResources = pgTable("cms_resources", {
  id: serial("id").primaryKey(),
  countryId: integer("country_id"),
  cityId: integer("city_id"),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  code: text("code"),
  type: text("type").default("attraction"),
  description: text("description"),
  operationalNotes: text("operational_notes"),
  imageUrl: text("image_url"),
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
  isFeatured: boolean("is_featured").default(false),
  status: text("status").default("draft"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const insertLandmarkSchema = createInsertSchema(cmsResources).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertLandmark = z.infer<typeof insertLandmarkSchema>;
export type Landmark = typeof cmsResources.$inferSelect;
