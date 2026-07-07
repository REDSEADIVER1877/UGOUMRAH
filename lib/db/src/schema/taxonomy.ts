import { pgTable, serial, text, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const cmsTaxonomyGroups = pgTable("cms_taxonomy_groups", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  description: text("description"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const cmsTaxonomyValues = pgTable("cms_taxonomy_values", {
  id: serial("id").primaryKey(),
  groupId: integer("group_id").notNull(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const insertTaxonomyGroupSchema = createInsertSchema(cmsTaxonomyGroups).omit({ id: true, createdAt: true });
export const insertTaxonomyValueSchema = createInsertSchema(cmsTaxonomyValues).omit({ id: true, createdAt: true });

export type TaxonomyGroup = typeof cmsTaxonomyGroups.$inferSelect;
export type TaxonomyValue = typeof cmsTaxonomyValues.$inferSelect;
