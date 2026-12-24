import { z } from "zod";

export const createSubscriptionSchema = z.object({
  planId: z.string().uuid(),
}).strict();

export type CreateSubscriptionInput = z.infer<
  typeof createSubscriptionSchema
>;