import { z } from 'zod'

export const createPackageSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().min(1, 'Description is required'),
  price: z.number().positive('Price must be positive'),
  duration: z.string().min(1, 'Duration is required'),
  destinations: z.array(z.string().min(1)).min(1, 'At least one destination required'),
  inclusions: z.array(z.string().min(1)).min(1, 'At least one inclusion required'),
  imageUrl: z.string().url().optional().or(z.literal('')),
  whatsappNumber: z.string().min(1, 'WhatsApp number is required'),
  isActive: z.boolean().default(true),
})

export const updatePackageSchema = createPackageSchema.partial()

export type CreatePackageInput = z.infer<typeof createPackageSchema>
export type UpdatePackageInput = z.infer<typeof updatePackageSchema>
