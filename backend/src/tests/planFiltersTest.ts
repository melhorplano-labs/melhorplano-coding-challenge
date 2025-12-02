import assert from "assert";
import { allPlansMock, applyPlanFilters, parseSpeedValue, filterByMinSpeed, filterByMaxPrice } from "../services/planService";

function run() {
  console.log("Running plan filters tests...");

  // parseSpeedValue
  assert(parseSpeedValue("100Mbps") === 100, "parseSpeedValue Mbps");
  assert(parseSpeedValue("1Gbps") === 1000, "parseSpeedValue Gbps");

  // filter by min speed: expect plans with speed >= 500 (e.g., 500Mbps, 600Mbps, etc.)
  const fast = filterByMinSpeed(allPlansMock, 500);
  assert(fast.every((p) => parseSpeedValue(p.speed) >= 500), "All plans >= 500Mbps");

  // filter by max price
  const cheap = filterByMaxPrice(allPlansMock, 80);
  assert(cheap.every((p) => p.price <= 80), "All plans <= 80");

  // combined via applyPlanFilters
  const combined = applyPlanFilters(allPlansMock, 500, 200);
  assert(combined.every((p) => parseSpeedValue(p.speed) >= 500 && p.price <= 200), "Combined filters apply");

  console.log("All plan filters tests passed.");
}

run();
