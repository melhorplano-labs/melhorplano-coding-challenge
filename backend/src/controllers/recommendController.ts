import { Request, Response } from "express";
import { recommendFromAll, Preferences } from "../services/recommendationService";

export function recommendController(req: Request, res: Response) {

  let body = req.body as Preferences;
  const topN = req.query.topN ? Number(req.query.topN) : req.body.topN ? Number(req.body.topN) : 5;
  const sortBy = req.query.sortBy ? String(req.query.sortBy) : undefined;
  const sortOrder = req.query.sortOrder === "desc" ? "desc" : "asc";


  if (req.query.weights && typeof req.query.weights === "string") {
    try {
      const parsed = JSON.parse(req.query.weights);
      body = { ...body, weights: parsed } as Preferences;
    } catch (e) {
      return res.status(400).json({ error: "Invalid weights JSON in query" });
    }
  }

  try {
    const results = recommendFromAll(body, topN, { sortBy, sortOrder });
    res.json({ recommendations: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to compute recommendations" });
  }
}
