import { Router } from "express";
import { db } from "@workspace/db";
import { faithJourneyContent } from "@workspace/db";
import { eq } from "drizzle-orm";
import { cmsAuthMiddleware } from "../../lib/auth.js";

const router = Router();
router.use(cmsAuthMiddleware);

router.get("/", async (_req, res) => {
  const rows = await db.select().from(faithJourneyContent);
  res.json(rows);
});

router.get("/:section", async (req, res) => {
  const row = await db.select().from(faithJourneyContent).where(eq(faithJourneyContent.section, req.params.section));
  if (!row[0]) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row[0]);
});

router.put("/:section", async (req, res) => {
  const existing = await db.select().from(faithJourneyContent).where(eq(faithJourneyContent.section, req.params.section));
  if (existing[0]) {
    const [row] = await db.update(faithJourneyContent)
      .set({ content: req.body.content ?? req.body, updatedAt: new Date() })
      .where(eq(faithJourneyContent.section, req.params.section)).returning();
    res.json(row);
  } else {
    const [row] = await db.insert(faithJourneyContent)
      .values({ section: req.params.section, content: req.body.content ?? req.body }).returning();
    res.status(201).json(row);
  }
});

export default router;
