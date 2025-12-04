import { Router } from "express";
import { recommendPlans } from "../controllers/recomendationController";

const router = Router();

router.get("/", recommendPlans);

export default router;
