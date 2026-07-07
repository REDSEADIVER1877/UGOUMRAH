import { Router } from "express";
import { db } from "@workspace/db";
import { cmsUmrahHotels } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { cmsAuthMiddleware } from "../../lib/auth.js";

const router = Router();
router.use(cmsAuthMiddleware);

router.get("/", async (_req, res) => {
  const rows = await db.select().from(cmsUmrahHotels).orderBy(asc(cmsUmrahHotels.location), asc(cmsUmrahHotels.name));
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const row = await db.select().from(cmsUmrahHotels).where(eq(cmsUmrahHotels.id, Number(req.params.id)));
  if (!row[0]) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row[0]);
});

router.post("/", async (req, res) => {
  const [row] = await db.insert(cmsUmrahHotels).values(req.body).returning();
  res.status(201).json(row);
});

router.put("/:id", async (req, res) => {
  const [row] = await db.update(cmsUmrahHotels).set({ ...req.body, updatedAt: new Date() })
    .where(eq(cmsUmrahHotels.id, Number(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row);
});

router.delete("/:id", async (req, res) => {
  await db.delete(cmsUmrahHotels).where(eq(cmsUmrahHotels.id, Number(req.params.id)));
  res.status(204).send();
});

export default router;
