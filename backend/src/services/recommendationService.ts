import { Plan, Plan as PlanType } from "../models/plan";
import { getAllPlans } from "./planService";

export interface Preferences {
  city?: string;
  budget?: number;
  operator?: string;
  profile?: string;
  minSpeed?: number;
  minDataCap?: number;
  weights?: Partial<Record<string, number>>;
}

function parseSpeed(speedStr: string): number {

  if (speedStr.toLowerCase().includes("gbps")) {
    return parseFloat(speedStr.toLowerCase().replace("gbps", "")) * 1000;
  }
  return parseInt(speedStr.replace(/[^0-9]/g, ""));
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export function scorePlan(plan: PlanType, prefs: Preferences, weights?: Partial<Record<string, number>>) {
  const defaultWeights: Record<string, number> = {
    city: 3,
    budget: 5,
    operator: 2,
    speed: 4,
    dataCap: 1,
  };
  const w: Record<string, number> = {
    city: weights?.city ?? defaultWeights.city,
    budget: weights?.budget ?? defaultWeights.budget,
    operator: weights?.operator ?? defaultWeights.operator,
    speed: weights?.speed ?? defaultWeights.speed,
    dataCap: weights?.dataCap ?? defaultWeights.dataCap,
  };

 
  if (!weights && prefs.profile) {
    const profile = String(prefs.profile).toLowerCase();
    const profilePresets: Record<string, Partial<Record<string, number>>> = {
      gamer: { speed: 8, dataCap: 2, budget: 1, city: 1, operator: 1 },
      streamer: { dataCap: 8, speed: 4, budget: 1, city: 1, operator: 1 },
      family: { dataCap: 6, budget: 3, speed: 3, city: 1, operator: 1 },
      economy: { budget: 8, speed: 2, dataCap: 1, city: 1, operator: 1 },
      default: {},
    };
    const preset = profilePresets[profile] || profilePresets.default;
    w.city = preset.city ?? w.city;
    w.budget = preset.budget ?? w.budget;
    w.operator = preset.operator ?? w.operator;
    w.speed = preset.speed ?? w.speed;
    w.dataCap = preset.dataCap ?? w.dataCap;
  }

  const cityScore = prefs.city
    ? plan.city.toLowerCase() === prefs.city.toLowerCase()
      ? 1
      : 0
    : 0;


  const operatorScore = prefs.operator
    ? plan.operator.toLowerCase() === prefs.operator.toLowerCase()
      ? 1
      : 0
    : 0;


  let budgetScore = 0;
  if (prefs.budget !== undefined) {
    const diff = Math.abs(plan.price - prefs.budget);
    const maxRange = Math.max(1, prefs.budget || 1);
    budgetScore = clamp01(1 - diff / maxRange);
  }


  const speedValue = parseSpeed(plan.speed);
  const speedScore = clamp01(speedValue / 2000);

  const dataCapScore = clamp01((plan.dataCap || 0) / 2000);

  const raw =
    cityScore * w.city +
    budgetScore * w.budget +
    operatorScore * w.operator +
    speedScore * w.speed +
    dataCapScore * w.dataCap;

  const maxPossible = w.city + w.budget + w.operator + w.speed + w.dataCap;
  const score = maxPossible > 0 ? raw / maxPossible : 0;

  return { score, details: { cityScore, budgetScore, operatorScore, speedScore, dataCapScore } };
}

export function recommend(
  plans: PlanType[],
  prefs: Preferences,
  topN: number = 5,
  postSort?: { sortBy?: string; sortOrder?: "asc" | "desc" }
) {
  const weights = prefs.weights;
  const scored = plans.map((p) => ({ plan: p, ...scorePlan(p, prefs, weights) }));
  scored.sort((a, b) => b.score - a.score);

  if (postSort && postSort.sortBy) {
    const key = postSort.sortBy;
    const order = postSort.sortOrder === "desc" ? -1 : 1;
    scored.sort((A, B) => {
      if (key === "score") return (A.score - B.score) * order;
      const va: any = (A.plan as any)[key];
      const vb: any = (B.plan as any)[key];
      if (va === undefined && vb === undefined) return 0;
      if (va === undefined) return 1 * order;
      if (vb === undefined) return -1 * order;
      const numA = parseFloat(String(va).replace(/[^0-9\.]/g, ""));
      const numB = parseFloat(String(vb).replace(/[^0-9\.]/g, ""));
      if (!isNaN(numA) && !isNaN(numB)) return (numA - numB) * order;
      return String(va).localeCompare(String(vb)) * order;
    });
  }

  return scored.slice(0, topN).map((s) => ({ ...s, plan: s.plan }));
}

export function recommendFromAll(
  prefs: Preferences,
  topN: number = 5,
  postSort?: { sortBy?: string; sortOrder?: "asc" | "desc" }
) {
  const plans = getAllPlans();
  let candidatePlans = plans;
  if (prefs.city) {
    candidatePlans = plans.filter(
      (p) => String(p.city).toLowerCase() === String(prefs.city).toLowerCase()
    );
  }
  return recommend(candidatePlans, prefs, topN, postSort);
}
