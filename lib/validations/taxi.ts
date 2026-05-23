import { z } from 'zod'

export const createTaxiRouteSchema = z.object({
  from: z.string().min(1, 'Origin is required'),
  to: z.string().min(1, 'Destination is required'),
  price: z.number().positive('Price must be positive'),
  vehicleType: z.string().min(1, 'Vehicle type is required'),
})

export const updateTaxiRouteSchema = createTaxiRouteSchema.partial()

export type CreateTaxiRouteInput = z.infer<typeof createTaxiRouteSchema>
export type UpdateTaxiRouteInput = z.infer<typeof updateTaxiRouteSchema>
