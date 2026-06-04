import { z } from 'zod'

export const healthResponseSchema = z.object({
  ok: z.literal(true),
})

export const recommendationSchema = z.object({
  id: z.string(),
  title: z.string(),
  reason: z.string(),
})

export const recommendationsResponseSchema = z.object({
  items: z.array(recommendationSchema),
})
