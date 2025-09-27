import { z } from 'zod'

export const createCategorySchema = z.object({
	body: z.object({
		name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
		description: z.string().optional(),
		isActive: z.boolean().default(true),
	}),
})

export const updateCategorySchema = z.object({
	body: z
		.object({
			name: z.string().min(2).optional(),
			description: z.string().optional(),
			isActive: z.boolean().optional(),
		})
		.partial(),
})

export type CreateCategoryInput = z.infer<typeof createCategorySchema>['body']
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>['body']
