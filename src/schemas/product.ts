import { z } from 'zod'

export const createProductSchema = z.object({
	body: z.object({
		name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
		description: z.string().min(10, 'Descrição deve ter pelo menos 10 caracteres'),
		price: z.number().positive('Preço deve ser positivo'),
		stock: z.number().int().nonnegative('Estoque não pode ser negativo'),
		images: z.array(z.string().url()).default([]),
		category: z.string().min(1, 'Categoria é obrigatória'),
		collection: z.string().optional(),
		isActive: z.boolean().default(true),
	}),
})

export const updateProductSchema = z.object({
	body: z
		.object({
			name: z.string().min(2).optional(),
			description: z.string().min(10).optional(),
			price: z.number().positive().optional(),
			stock: z.number().int().nonnegative().optional(),
			images: z.array(z.string().url()).optional(),
			category: z.string().min(1).optional(),
			collection: z.string().optional(),
			isActive: z.boolean().optional(),
		})
		.partial(),
})

export type CreateProductInput = z.infer<typeof createProductSchema>['body']
export type UpdateProductInput = z.infer<typeof updateProductSchema>['body']
