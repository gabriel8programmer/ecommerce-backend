import { z } from 'zod/v4'
import { getErrorSchemasByStatus } from '../utils/getErrorSchemasByStatus'
import { UserSchema } from './user-schemas'

export const RegisterUserSchema = UserSchema.pick({
	name: true,
	email: true,
	password: true,
	role: true,
})

export const LoginUserSchema = z.object({
	email: z.email('Invalid email!'),
	password: z.string().min(6, 'Password should be has min six characters!'),
})

export const LoginResponse = z.object({
	refreshToken: z.string(),
	accessToken: z.string(),
	message: z.string().optional(),
})

export const RegisterErrorSchemas = getErrorSchemasByStatus(400, 409)
export const SignInErrorSchemas = getErrorSchemasByStatus(400, 401)
export const SignOutErrorSchemas = getErrorSchemasByStatus(401)
