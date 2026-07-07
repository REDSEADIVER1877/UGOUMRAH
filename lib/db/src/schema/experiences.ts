import { pgTable, serial, text, boolean, integer, timestamp, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cmsExperiences = pgTable("cms_experiences", {
  id: serial("id").primaryKey(),
  countryId: integer("country_id"),
  cityId: integer("city_id"),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  type: text("type").default("activity"),
  code: text("code"),
  description: text("description"),
  difficulty: text("difficulty").default("easy"),
  locationSummary: text("location_summary"),
  durationDays: integer("duration_days").default(0),
  durationHours: integer("duration_hours").default(0),
  durationMinutes: integer("duration_minutes").default(0),
  price: text("price"),
  imageUrl: text("image_url"),
  mediaUrls: text("media_urls"),
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
  knowBeforeYouGo: text("know_before_you_go"),
  whatToBring: text("what_to_bring"),
  inclusions: text("inclusions"),
  exclusions: text("exclusions"),
  availability: text("availability"),
  isFeatured: boolean("is_featured").default(false),
  status: text("status").default("draft"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const insertExperienceSchema = createInsertSchema(cmsExperiences).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertExperience = z.infer<typeof insertExperienceSchema>;
export type Experience = typeof cmsExperiences.$inferSelect;
