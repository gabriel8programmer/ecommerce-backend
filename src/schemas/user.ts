import { z } from 'zod'

export const createUserSchema = z.object({
	body: z.object({
		name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
		email: z.string().email('Email inválido'),
		password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
		role: z.enum(['customer', 'admin']).default('customer'),
	}),
})

export const updateUserSchema = z.object({
	body: z
		.object({
			name: z.string().min(2).optional(),
			email: z.string().email().optional(),
		})
		.partial(),
})

export type CreateUserInput = z.infer<typeof createUserSchema>['body']
export type UpdateUserInput = z.infer<typeof updateUserSchema>['body']
