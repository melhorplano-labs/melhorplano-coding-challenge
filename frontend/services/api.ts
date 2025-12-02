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

export interface RecommendationPreferences {
  city?: string;
  budget?: number;
  operator?: string;
  profile?: string;
  minSpeed?: number;
  minDataCap?: number;
  weights?: Record<string, number>;
  topN?: number;
}

export async function recommendPlans(prefs: RecommendationPreferences) {
  const { data } = await api.post("/plans/recommend", prefs);
  return data;
}

export async function recommendPlansWithQuery(prefs: RecommendationPreferences, options?: { sortBy?: string; sortOrder?: string; topN?: number }) {
  const params: any = {};
  if (options?.sortBy) params.sortBy = options.sortBy;
  if (options?.sortOrder) params.sortOrder = options.sortOrder;
  if (options?.topN) params.topN = options.topN;
  
  const { data } = await api.post(`/plans/recommend`, prefs, { params });
  return data;
}
