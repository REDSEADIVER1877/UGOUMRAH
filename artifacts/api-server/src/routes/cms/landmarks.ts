import { Router } from "express";
import { db } from "@workspace/db";
import { cmsResources } from "@workspace/db";
import { eq, inArray } from "drizzle-orm";
import { cmsAuthMiddleware } from "../../lib/auth.js";

const router = Router();
router.use(cmsAuthMiddleware);

router.get("/", async (_req, res) => {
  const rows = await db.select().from(cmsResources);
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const row = await db.select().from(cmsResources).where(eq(cmsResources.id, Number(req.params.id)));
  if (!row[0]) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row[0]);
});

router.post("/", async (req, res) => {
  const [row] = await db.insert(cmsResources).values(req.body).returning();
  res.status(201).json(row);
});

router.put("/:id", async (req, res) => {
  const [row] = await db.update(cmsResources).set({ ...req.body, updatedAt: new Date() })
    .where(eq(cmsResources.id, Number(req.params.id))).returning();
  if (!row) { res.status(404).json({ error: "Not found" }); return; }
  res.json(row);
});

router.patch("/:id/status", async (req, res) => {
  const current = await db.select().from(cmsResources).where(eq(cmsResources.id, Number(req.params.id)));
  if (!current[0]) { res.status(404).json({ error: "Not found" }); return; }
  const newStatus = current[0].status === "published" ? "draft" : "published";
  const [row] = await db.update(cmsResources).set({ status: newStatus, updatedAt: new Date() })
    .where(eq(cmsResources.id, Number(req.params.id))).returning();
  res.json(row);
});

router.patch("/:id/featured", async (req, res) => {
  const current = await db.select().from(cmsResources).where(eq(cmsResources.id, Number(req.params.id)));
  if (!current[0]) { res.status(404).json({ error: "Not found" }); return; }
  const [row] = await db.update(cmsResources).set({ isFeatured: !current[0].isFeatured, updatedAt: new Date() })
    .where(eq(cmsResources.id, Number(req.params.id))).returning();
  res.json(row);
});

router.delete("/:id", async (req, res) => {
  await db.delete(cmsResources).where(eq(cmsResources.id, Number(req.params.id)));
  res.status(204).send();
});

router.delete("/", async (req, res) => {
  const { ids } = req.body as { ids: number[] };
  if (!ids?.length) { res.status(400).json({ error: "ids required" }); return; }
  await db.delete(cmsResources).where(inArray(cmsResources.id, ids));
  res.status(204).send();
});

export default router;
