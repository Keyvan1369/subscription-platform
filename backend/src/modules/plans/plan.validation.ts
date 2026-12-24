import { z } from "zod";

export const createPlanSchema = z.object({
  name: z.string().trim().min(2).max(100),

  description: z.string().trim().max(500).optional(),

  price: z.string().regex(
    /^\d{1,8}(\.\d{1,2})?$/,
    "Price must be a valid non-negative decimal"
  ),

  currency: z.literal("EUR").default("EUR"),

  interval: z.enum(["MONTHLY", "YEARLY"]),
}).strict();

export const updatePlanSchema = createPlanSchema
  .pick({
    name: true,
    description: true,
    price: true,
  })
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field must be provided",
    }
  );

export type CreatePlanInput = z.infer<typeof createPlanSchema>;

export type UpdatePlanInput = z.infer<typeof updatePlanSchema>;