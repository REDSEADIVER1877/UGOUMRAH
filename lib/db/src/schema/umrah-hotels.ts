import { pgTable, serial, text, boolean, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cmsUmrahHotels = pgTable("cms_umrah_hotels", {
  id: serial("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  name: text("name").notNull(),
  location: text("location").default("makkah"),
  stars: integer("stars").default(5),
  address: text("address"),
  image: text("image"),
  description: text("description"),
  status: text("status").default("published"),
  isFeatured: boolean("is_featured").default(false),
  pricing: jsonb("pricing").default([]),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const insertUmrahHotelSchema = createInsertSchema(cmsUmrahHotels).omit({ id: true, updatedAt: true });
export type InsertUmrahHotel = z.infer<typeof insertUmrahHotelSchema>;
export type UmrahHotel = typeof cmsUmrahHotels.$inferSelect;
