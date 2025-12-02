import { recommend } from "../services/recommendationService";
import { allPlansMock } from "../services/planService";

describe("recommendationService", () => {
  it("returns at most topN results and they are sorted by score desc", () => {
    const prefs = { city: "São Paulo", budget: 150, operator: "Vivo" } as any;
    const results = recommend(allPlansMock, prefs, 3);
    expect(results.length).toBeLessThanOrEqual(3);
    for (let i = 1; i < results.length; i++) {
      expect(results[i - 1].score).toBeGreaterThanOrEqual(results[i].score);
    }
    expect(results[0].score).toBeGreaterThanOrEqual(0);
    expect(results[0].score).toBeLessThanOrEqual(1);
  });
});
