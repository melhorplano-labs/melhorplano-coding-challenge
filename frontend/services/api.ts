import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001",
});

export default api;

export interface PlanSearchParams {
  minPrice?: number;
  maxPrice?: number;
  minDataCap?: number;
  maxDataCap?: number;
  operator?: string;
  city?: string;
  name?: string;
  page?: number;
  pageSize?: number;
}

export async function fetchFilteredPlans(params: PlanSearchParams) {
  const { data } = await api.get("/plans/search", { params });
  return data;
}

export interface RecommendationParams {
  city?: string;
  operator?: string;
  maxBudget?: number;
  profile?: "basic" | "family" | "premium";
  minSpeed?: number;
  minDataCap?: number;
}

export interface RecommendedPlan {
  id: number;
  name: string;
  speed: string;
  price: number;
  operator: string;
  city: string;
  dataCap: number;
  score: number;
  matchReasons: string[];
}

export interface RecommendationResult {
  recommended: RecommendedPlan;
}

export async function fetchRecommendations(params: RecommendationParams) {
  const { data } = await api.get("/plans/recommendations", { params });
  return data;
}