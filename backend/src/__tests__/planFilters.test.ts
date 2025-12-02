import { parseSpeedValue, filterByMinSpeed, filterByMaxPrice, applyPlanFilters } from "../services/planService";
import { allPlansMock } from "../services/planService";

describe("plan filter utilities", () => {
  test("parseSpeedValue handles Mbps and Gbps", () => {
    expect(parseSpeedValue("100Mbps")).toBe(100);
    expect(parseSpeedValue("1Gbps")).toBe(1000);
  });

  test("filterByMinSpeed filters correctly", () => {
    const fast = filterByMinSpeed(allPlansMock, 500);
    expect(fast.every((p) => parseSpeedValue(p.speed) >= 500)).toBe(true);
  });

  test("filterByMaxPrice filters correctly", () => {
    const cheap = filterByMaxPrice(allPlansMock, 80);
    expect(cheap.every((p) => p.price <= 80)).toBe(true);
  });

  test("applyPlanFilters combines filters", () => {
    const combined = applyPlanFilters(allPlansMock, 500, 200);
    expect(combined.every((p) => parseSpeedValue(p.speed) >= 500 && p.price <= 200)).toBe(true);
  });
});
