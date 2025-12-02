import assert from "assert";
import { recommend } from "../services/recommendationService";
import { allPlansMock } from "../services/planService";

function run() {
  console.log("Running recommendation tests...");

  const prefs = { city: "São Paulo", budget: 150, operator: "Vivo" } as any;
  const results = recommend(allPlansMock, prefs, 3);

  // Basic assertions: results length <= 3 and scores descending
  assert(results.length <= 3, "Should return up to 3 recommendations");
  for (let i = 1; i < results.length; i++) {
    assert(results[i - 1].score >= results[i].score, "Scores should be descending");
  }

  // Check that at least the top result has score >= 0
  assert(results[0].score >= 0 && results[0].score <= 1, "Score in range [0,1]");

  console.log("All recommendation tests passed.");
}

run();
