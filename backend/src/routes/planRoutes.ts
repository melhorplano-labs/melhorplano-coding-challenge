import { Router } from "express";
import {
  allPlans,
  filteredPlans,
  planSearch,
} from "../controllers/planController";
import { getRecommendations } from "../controllers/recommendationController";

const router = Router();

router.get("/", allPlans);
router.get("/filtered", filteredPlans);
router.get("/search", planSearch);
router.get("/recommendations", getRecommendations);

export default router;
