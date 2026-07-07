import { pgTable, serial, text, boolean, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cmsTours = pgTable("cms_tours", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  code: text("code"),
  description: text("description"),
  imageUrl: text("image_url"),
  numberOfDays: integer("number_of_days").default(1),
  numberOfNights: integer("number_of_nights").default(0),
  b2cPrice: text("b2c_price"),
  b2bPrice: text("b2b_price"),
  category: text("category"),
  countryId: integer("country_id"),
  startCityId: integer("start_city_id"),
  endCityId: integer("end_city_id"),
  travelStyleId: integer("travel_style_id"),
  groupSizeId: integer("group_size_id"),
  packageTypeId: integer("package_type_id"),
  destinationId: integer("destination_id"),
  status: text("status").default("draft"),
  isActive: boolean("is_active").default(true),
  isFeatured: boolean("is_featured").default(false),
  highlights: text("highlights"),
  termsAndConditions: text("terms_and_conditions"),
  cancellationPolicy: text("cancellation_policy"),
  remarks: text("remarks"),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const cmsItineraryDays = pgTable("cms_itinerary_days", {
  id: serial("id").primaryKey(),
  tourId: integer("tour_id").notNull(),
  dayNo: integer("day_no").notNull(),
  code: text("code"),
  title: text("title").notNull(),
  body: text("body"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const cmsTourInclusions = pgTable("cms_tour_inclusions", {
  id: serial("id").primaryKey(),
  tourId: integer("tour_id").notNull(),
  text: text("text").notNull(),
  type: text("type").default("inclusion"),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const insertTourSchema = createInsertSchema(cmsTours).omit({ id: true, createdAt: true, updatedAt: true });
export const insertItineraryDaySchema = createInsertSchema(cmsItineraryDays).omit({ id: true, createdAt: true, updatedAt: true });
export const insertTourInclusionSchema = createInsertSchema(cmsTourInclusions).omit({ id: true, createdAt: true, updatedAt: true });

export type InsertTour = z.infer<typeof insertTourSchema>;
export type Tour = typeof cmsTours.$inferSelect;
export type ItineraryDay = typeof cmsItineraryDays.$inferSelect;
export type TourInclusion = typeof cmsTourInclusions.$inferSelect;
