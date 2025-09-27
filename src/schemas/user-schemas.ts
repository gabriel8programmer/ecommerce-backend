// schemas/userSchemas.ts
import { z } from 'zod/v4'

export const UserRoleSchema = z.enum(['customer', 'admin'])

export const UserSchema = z.object({
	id: z.string().optional(),
	name: z.string().min(2, 'Name should be has min two caracters'),
	email: z.email('Invalid email'),
	password: z.string().min(6, 'Password should be has min six characters!').optional(),
	role: UserRoleSchema.default('customer'),
	isActive: z.boolean().default(true),
	createdAt: z.date().optional(),
	updatedAt: z.date().optional(),
})

export const UserResponseSchema = UserSchema.omit({
	password: true,
})
