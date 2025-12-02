import { Router } from "express";
import {
  allPlans,
  filteredPlans,
  planSearch,
} from "../controllers/planController";
import { recommendController } from "../controllers/recommendController";
import { validate } from "../middleware/validate";
import { planSearchQuerySchema, recommendBodySchema } from "../validators/requestSchemas";

const router = Router();

router.get("/", allPlans);
router.get("/filtered", filteredPlans);
router.get("/search", validate(planSearchQuerySchema, "query"), planSearch);
router.post("/recommend", validate(recommendBodySchema, "body"), recommendController);

export default router;
