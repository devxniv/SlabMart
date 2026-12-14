import { Router } from "express";
import { livenessCheck, readinessCheck } from "./healthCheck.controller.js";

const router = Router();

router.route("/live").get(livenessCheck);
router.route("/ready").get(readinessCheck);

export default router;
