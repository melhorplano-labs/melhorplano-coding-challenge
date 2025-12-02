import { z } from "zod";

export const planSearchQuerySchema = z.object({
  minPrice: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().optional()),
  maxPrice: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().optional()),
  minDataCap: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().optional()),
  maxDataCap: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().optional()),
  operator: z.string().optional(),
  city: z.string().optional(),
  name: z.string().optional(),
  page: z.preprocess((v: unknown) => (v === undefined ? 1 : Number(v)), z.number().int().positive()).optional(),
  pageSize: z.preprocess((v: unknown) => (v === undefined ? 5 : Number(v)), z.number().int().positive()).optional(),
  sortBy: z.string().optional(),
  sortOrder: z.union([z.literal("asc"), z.literal("desc")]).optional(),
});

export const recommendBodySchema = z.object({
  city: z.string().optional(),
  budget: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().optional()),
  operator: z.string().optional(),
  minSpeed: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().optional()),
  minDataCap: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().optional()),
  weights: z.record(z.number()).optional(),
  topN: z.preprocess((v: unknown) => (v === undefined ? undefined : Number(v)), z.number().int().positive().optional()),
});
