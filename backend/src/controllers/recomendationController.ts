import { Request, Response } from "express";
import { UserPreferences, UserProfile } from "../models/recomendation";
import getRecommendations from "../services/recommendationService";

export function recommendPlans(req: Request, res: Response) {
    const { city, maxPrice, profile, operator } = req.query;
    
    if (!city) {
      return res.status(400).json({ error: 'Cidade é obrigatória para a recomendação.' });
    }

    const preferences: UserPreferences = {
      city: city.toString(),
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      profile: profile as UserProfile || UserProfile.BASIC,
      operator: operator?.toString()
    };

    const recommendations = getRecommendations(preferences);

    return res.json(recommendations);
}