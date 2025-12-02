import { Request, Response, NextFunction } from "express";
import { ZodTypeAny } from "zod";

export function validate(schema: ZodTypeAny, source: "body" | "query" | "params" = "body") {
  return (req: Request, res: Response, next: NextFunction) => {
    const toValidate = source === "body" ? req.body : source === "query" ? req.query : req.params;
    const result = schema.safeParse(toValidate);
    if (!result.success) {
      return res.status(400).json({ error: "Invalid request", details: result.error.format() });
    }
    if (source === "body") req.body = result.data;
    if (source === "query") req.query = result.data as any;
    if (source === "params") req.params = result.data as any;
    next();
  };
}
