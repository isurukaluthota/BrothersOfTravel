import { z } from 'zod'

export const createPlaceSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  description: z.string().min(1, 'Description is required'),
  imageUrl: z.string().url().optional().or(z.literal('')),
  isPopular: z.boolean().default(false),
  category: z.string().optional(),
})

export const updatePlaceSchema = createPlaceSchema.partial()

export type CreatePlaceInput = z.infer<typeof createPlaceSchema>
export type UpdatePlaceInput = z.infer<typeof updatePlaceSchema>
