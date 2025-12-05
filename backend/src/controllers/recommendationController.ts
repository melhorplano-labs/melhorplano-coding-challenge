import { Request, Response } from "express";
import { recommendPlans, UserPreferences } from "../services/recommendationService";

export function getRecommendations(req: Request, res: Response) {
  try {
    const {
      city,
      operator,
      maxBudget,
      profile,
      minSpeed,
      minDataCap,
    } = req.query;

    const preferences: UserPreferences = {
      city: city ? String(city) : undefined,
      operator: operator ? String(operator) : undefined,
      maxBudget: maxBudget ? Number(maxBudget) : undefined,
      profile: profile ? (profile as "basic" | "family" | "premium") : undefined,
      minSpeed: minSpeed ? Number(minSpeed) : undefined,
      minDataCap: minDataCap ? Number(minDataCap) : undefined,
    };

    const result = recommendPlans(preferences);

    res.json(result);
  } catch (error) {
    console.error("Error getting recommendations:", error);
    res.status(500).json({
      error: "Erro ao obter recomendações",
      message: error instanceof Error ? error.message : "Erro desconhecido",
    });
  }
}
