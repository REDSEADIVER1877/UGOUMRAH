import { Router, type IRouter } from "express";
import healthRouter from "./health";
import cmsRouter from "./cms/index.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/api/cms", cmsRouter);

export default router;
