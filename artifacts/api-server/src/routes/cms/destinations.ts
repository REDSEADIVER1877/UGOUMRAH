import { Router } from "express";
import { db } from "@workspace/db";
import { cmsDestinations } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { cmsAuthMiddleware } from "../../lib/auth.js";

const router = Router();
router.use(cmsAuthMiddleware);

router.get("/", async (_req, res) => {
  const rows = await db.select().from(cmsDestinations).orderBy(asc(cmsDestinations.sortOrder));
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const row = await db.select().from(cmsDestinations).where(eq(cmsDestinations.id, Number(req.params.id)));
  if (!row[0]) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row[0]);
});

router.post("/", async (req, res) => {
  const [row] = await db.insert(cmsDestinations).values(req.body).returning();
  res.status(201).json(row);
});

router.put("/:id", async (req, res) => {
  const [row] = await db.update(cmsDestinations).set({ ...req.body, updatedAt: new Date() })
    .where(eq(cmsDestinations.id, Number(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row);
});

router.delete("/:id", async (req, res) => {
  await db.delete(cmsDestinations).where(eq(cmsDestinations.id, Number(req.params.id)));
  res.status(204).send();
});

export default router;
