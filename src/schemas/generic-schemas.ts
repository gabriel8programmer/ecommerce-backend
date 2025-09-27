import { z } from 'zod/v4'

export const ErrorSchema = z.object({
	status: z.number(),
	error: z.string(),
	message: z.string(),
    description: z.string(),
})
