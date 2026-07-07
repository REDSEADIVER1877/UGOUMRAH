import { Router } from "express";
import { db } from "@workspace/db";
import { cmsPackages, cmsPackageInclusions } from "@workspace/db";
import { eq } from "drizzle-orm";
import { cmsAuthMiddleware } from "../../lib/auth.js";

const router = Router();
router.use(cmsAuthMiddleware);

router.get("/", async (_req, res) => {
  const rows = await db.select().from(cmsPackages);
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [pkg] = await db.select().from(cmsPackages).where(eq(cmsPackages.id, id));
  if (!pkg) { res.status(404).json({ error: "Not found" }); return; }
  const inclusions = await db.select().from(cmsPackageInclusions).where(eq(cmsPackageInclusions.packageId, id));
  res.json({ ...pkg, inclusions });
});

router.post("/", async (req, res) => {
  const { inclusions: incl, exclusions: excl, ...pkgData } = req.body;
  const [pkg] = await db.insert(cmsPackages).values(pkgData).returning();
  const all = [
    ...(incl ?? []).map((t: string) => ({ packageId: pkg.id, text: t, type: "inclusion" })),
    ...(excl ?? []).map((t: string) => ({ packageId: pkg.id, text: t, type: "exclusion" })),
  ];
  if (all.length) await db.insert(cmsPackageInclusions).values(all);
  res.status(201).json(pkg);
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { inclusions: incl, exclusions: excl, ...pkgData } = req.body;
  const [pkg] = await db.update(cmsPackages).set({ ...pkgData, updatedAt: new Date() }).where(eq(cmsPackages.id, id)).returning();
  if (!pkg) { res.status(404).json({ error: "Not found" }); return; }
  if (incl !== undefined || excl !== undefined) {
    await db.delete(cmsPackageInclusions).where(eq(cmsPackageInclusions.packageId, id));
    const all = [
      ...(incl ?? []).map((t: string) => ({ packageId: id, text: t, type: "inclusion" })),
      ...(excl ?? []).map((t: string) => ({ packageId: id, text: t, type: "exclusion" })),
    ];
    if (all.length) await db.insert(cmsPackageInclusions).values(all);
  }
  res.json(pkg);
});

router.patch("/:id/status", async (req, res) => {
  const [current] = await db.select().from(cmsPackages).where(eq(cmsPackages.id, Number(req.params.id)));
  if (!current) { res.status(404).json({ error: "Not found" }); return; }
  const [row] = await db.update(cmsPackages).set({ status: current.status === "published" ? "draft" : "published", updatedAt: new Date() })
    .where(eq(cmsPackages.id, Number(req.params.id))).returning();
  res.json(row);
});

router.patch("/:id/featured", async (req, res) => {
  const [current] = await db.select().from(cmsPackages).where(eq(cmsPackages.id, Number(req.params.id)));
  if (!current) { res.status(404).json({ error: "Not found" }); return; }
  const [row] = await db.update(cmsPackages).set({ isFeatured: !current.isFeatured, updatedAt: new Date() })
    .where(eq(cmsPackages.id, Number(req.params.id))).returning();
  res.json(row);
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(cmsPackageInclusions).where(eq(cmsPackageInclusions.packageId, id));
  await db.delete(cmsPackages).where(eq(cmsPackages.id, id));
  res.status(204).send();
});

export default router;
