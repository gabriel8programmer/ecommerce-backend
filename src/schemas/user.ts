// schemas/userSchemas.ts
import { z } from 'zod/v4'

export const UserRoleSchema = z.enum(['customer', 'admin'])

export const UserSchema = z.object({
	id: z.string().optional(),
	name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
	email: z.email('Email inválido'),
	password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres').optional(),
	role: UserRoleSchema.default('customer'),
	isActive: z.boolean().default(true),
	createdAt: z.date().optional(),
	updatedAt: z.date().optional(),
})

export const RegisterUserSchema = UserSchema.pick({
	name: true,
	email: true,
	password: true,
	role: true,
})

export const LoginUserSchema = UserSchema.pick({
	email: true,
	password: true,
})

export const UserResponseSchema = UserSchema.omit({
	password: true,
})

export type RegisterUserInput = z.infer<typeof RegisterUserSchema>
export type LoginUserInput = z.infer<typeof LoginUserSchema>
export type UserResponse = z.infer<typeof UserResponseSchema>
