import { z } from 'zod'

export const cartItemSchema = z.object({
	product: z.string().min(1, 'ID do produto é obrigatório'),
	quantity: z.number().int().positive('Quantidade deve ser positiva'),
	price: z.number().positive('Preço deve ser positivo'),
})

export const createCartSchema = z.object({
	body: z.object({
		items: z.array(cartItemSchema).default([]),
		userId: z.string().min(1, 'ID do usuário é obrigatório'),
	}),
})

export const updateCartSchema = z.object({
	body: z
		.object({
			items: z.array(cartItemSchema).optional(),
		})
		.partial(),
})

export type CartItem = z.infer<typeof cartItemSchema>
export type CreateCartInput = z.infer<typeof createCartSchema>['body']
export type UpdateCartInput = z.infer<typeof updateCartSchema>['body']
