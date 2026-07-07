import { Router } from "express";
import authRouter from "./auth.js";
import destinationsRouter from "./destinations.js";
import countriesRouter from "./countries.js";
import citiesRouter from "./cities.js";
import landmarksRouter from "./landmarks.js";
import experiencesRouter from "./experiences.js";
import accommodationsRouter from "./accommodations.js";
import umrahHotelsRouter from "./umrah-hotels.js";
import faithJourneyRouter from "./faith-journey.js";
import toursRouter from "./tours.js";
import packagesRouter from "./packages.js";

const router = Router();

router.use(authRouter);
router.use("/destinations", destinationsRouter);
router.use("/countries", countriesRouter);
router.use("/cities", citiesRouter);
router.use("/resources", landmarksRouter);
router.use("/experiences", experiencesRouter);
router.use("/accommodations", accommodationsRouter);
router.use("/umrah-hotels", umrahHotelsRouter);
router.use("/faith-journey", faithJourneyRouter);
router.use("/tours", toursRouter);
router.use("/packages", packagesRouter);

export default router;
