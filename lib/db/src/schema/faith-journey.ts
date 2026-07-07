import { pgTable, serial, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const faithJourneyContent = pgTable("faith_journey_content", {
  id: serial("id").primaryKey(),
  section: varchar("section", { length: 100 }).unique().notNull(),
  content: jsonb("content").default({}),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const insertFaithJourneySchema = createInsertSchema(faithJourneyContent).omit({ id: true, updatedAt: true });
export type InsertFaithJourney = z.infer<typeof insertFaithJourneySchema>;
export type FaithJourney = typeof faithJourneyContent.$inferSelect;
