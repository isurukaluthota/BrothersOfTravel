import { z } from 'zod'

export const createReviewSchema = z.object({
  authorName: z.string().min(1, 'Name is required').max(100),
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(10, 'Comment must be at least 10 characters').max(1000),
  photoUrls: z.array(z.string().url()).max(5, 'Maximum 5 photos allowed').default([]),
})

export type CreateReviewInput = z.infer<typeof createReviewSchema>

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

export type LoginInput = z.infer<typeof loginSchema>
