import { z } from 'zod'

export const createCollectionSchema = z.object({
	body: z.object({
		name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
		description: z.string().optional(),
		isActive: z.boolean().default(true),
	}),
})

export const updateCollectionSchema = z.object({
	body: z
		.object({
			name: z.string().min(2).optional(),
			description: z.string().optional(),
			isActive: z.boolean().optional(),
		})
		.partial(),
})

export type CreateCollectionInput = z.infer<typeof createCollectionSchema>['body']
export type UpdateCollectionInput = z.infer<typeof updateCollectionSchema>['body']
