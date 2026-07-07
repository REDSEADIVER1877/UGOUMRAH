import { Router } from "express";
import { db } from "@workspace/db";
import { cmsTours, cmsItineraryDays, cmsTourInclusions } from "@workspace/db";
import { eq } from "drizzle-orm";
import { cmsAuthMiddleware } from "../../lib/auth.js";

const router = Router();
router.use(cmsAuthMiddleware);

router.get("/", async (_req, res) => {
  const rows = await db.select().from(cmsTours);
  res.json(rows);
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [tour] = await db.select().from(cmsTours).where(eq(cmsTours.id, id));
  if (!tour) { res.status(404).json({ error: "Not found" }); return; }
  const days = await db.select().from(cmsItineraryDays).where(eq(cmsItineraryDays.tourId, id));
  const inclusions = await db.select().from(cmsTourInclusions).where(eq(cmsTourInclusions.tourId, id));
  res.json({ ...tour, days, inclusions });
});

router.post("/", async (req, res) => {
  const { itinerary, inclusions: incl, exclusions: excl, ...tourData } = req.body;
  const [tour] = await db.insert(cmsTours).values(tourData).returning();
  if (itinerary?.length) {
    await db.insert(cmsItineraryDays).values(itinerary.map((d: { day?: number; dayNo?: number; title: string; body?: string; code?: string }, i: number) => ({
      tourId: tour.id, dayNo: d.day ?? d.dayNo ?? i + 1, title: d.title, body: d.body ?? d.body, code: d.code,
    })));
  }
  const allInclusions = [
    ...(incl ?? []).map((t: string) => ({ tourId: tour.id, text: t, type: "inclusion" })),
    ...(excl ?? []).map((t: string) => ({ tourId: tour.id, text: t, type: "exclusion" })),
  ];
  if (allInclusions.length) await db.insert(cmsTourInclusions).values(allInclusions);
  res.status(201).json(tour);
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { itinerary, inclusions: incl, exclusions: excl, ...tourData } = req.body;
  const [tour] = await db.update(cmsTours).set({ ...tourData, updatedAt: new Date() }).where(eq(cmsTours.id, id)).returning();
  if (!tour) { res.status(404).json({ error: "Not found" }); return; }
  if (itinerary !== undefined) {
    await db.delete(cmsItineraryDays).where(eq(cmsItineraryDays.tourId, id));
    if (itinerary.length) {
      await db.insert(cmsItineraryDays).values(itinerary.map((d: { day?: number; dayNo?: number; title: string; body?: string; code?: string }, i: number) => ({
        tourId: id, dayNo: d.day ?? d.dayNo ?? i + 1, title: d.title, body: d.body, code: d.code,
      })));
    }
  }
  if (incl !== undefined || excl !== undefined) {
    await db.delete(cmsTourInclusions).where(eq(cmsTourInclusions.tourId, id));
    const allInclusions = [
      ...(incl ?? []).map((t: string) => ({ tourId: id, text: t, type: "inclusion" })),
      ...(excl ?? []).map((t: string) => ({ tourId: id, text: t, type: "exclusion" })),
    ];
    if (allInclusions.length) await db.insert(cmsTourInclusions).values(allInclusions);
  }
  res.json(tour);
});

router.patch("/:id/status", async (req, res) => {
  const [current] = await db.select().from(cmsTours).where(eq(cmsTours.id, Number(req.params.id)));
  if (!current) { res.status(404).json({ error: "Not found" }); return; }
  const [row] = await db.update(cmsTours).set({ status: current.status === "published" ? "draft" : "published", updatedAt: new Date() })
    .where(eq(cmsTours.id, Number(req.params.id))).returning();
  res.json(row);
});

router.patch("/:id/featured", async (req, res) => {
  const [current] = await db.select().from(cmsTours).where(eq(cmsTours.id, Number(req.params.id)));
  if (!current) { res.status(404).json({ error: "Not found" }); return; }
  const [row] = await db.update(cmsTours).set({ isFeatured: !current.isFeatured, updatedAt: new Date() })
    .where(eq(cmsTours.id, Number(req.params.id))).returning();
  res.json(row);
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(cmsItineraryDays).where(eq(cmsItineraryDays.tourId, id));
  await db.delete(cmsTourInclusions).where(eq(cmsTourInclusions.tourId, id));
  await db.delete(cmsTours).where(eq(cmsTours.id, id));
  res.status(204).send();
});

export default router;
