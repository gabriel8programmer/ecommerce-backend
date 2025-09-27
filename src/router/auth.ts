// routes/authRoutes.ts
import { FastifyRequest, FastifyReply } from 'fastify'
import { UserResponseSchema } from '../schemas/user-schemas'
import { FastifyTypedInstance } from '../types/fastify-typed-instance'
import {
	LoginResponse,
	LoginUserSchema,
	RegisterErrorSchemas,
	RegisterUserSchema,
	SignInErrorSchemas,
	SignOutErrorSchemas,
} from '../schemas/auth-schemas'
import z from 'zod/v4'
import { registerUserUseCase, signinUseCase, signoutUseCase } from './container'

export async function authRoutes(app: FastifyTypedInstance) {
	// Armazenamento simples de tokens (em produção use Redis)
	const activeTokens = new Set<string>()

	// Rota de Registro
	app.route({
		method: 'POST',
		url: '/register',
		schema: {
			tags: ['Authentication'],
			summary: 'Registrar um novo usuário',
			description: 'Cria uma nova conta de usuário no sistema',
			body: RegisterUserSchema,
			response: {
				201: UserResponseSchema,
				...RegisterErrorSchemas,
			},
		},
		handler: async (request, reply) => {
			const newUser = await registerUserUseCase.execute(request.body)
			return reply.status(201).send(newUser)
		},
	})

	// Rota de Login
	app.route({
		method: 'POST',
		url: '/signin',
		schema: {
			tags: ['Authentication'],
			summary: 'Login de usuário',
			description: 'Autentica um usuário e retorna um token de acesso',
			body: LoginUserSchema,
			response: {
				200: LoginResponse,
				...SignInErrorSchemas,
			},
		},
		handler: async (request, reply) => {
			const signInResponse = await signinUseCase.execute(request.body)
			return signInResponse
		},
	})

	// Rota de Logout
	app.route({
		method: 'POST',
		url: '/signout',
		schema: {
			tags: ['Authentication'],
			summary: 'Logout de usuário',
			description: 'Invalida o token de acesso do usuário',
			response: {
				200: z.object({ message: z.string('Logout successfuly!') }),
				...SignOutErrorSchemas,
			},
		},
		handler: async (request: FastifyRequest, reply: FastifyReply) => {
			const token = request.headers.authorization

			if (!token || !token.startsWith('Bearer ')) {
				return reply.status(401).send({
					error: 'Unauthorized',
					message: 'Token não fornecido',
				})
			}

			const logoutResponse = await signoutUseCase.execute({ token })
			return { message: 'Logout successfuly!' }
		},
	})

	// Middleware de autenticação (opcional, para uso futuro)
	app.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
		const authHeader = request.headers.authorization

		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			return reply.status(401).send({
				error: 'Unauthorized',
				message: 'Token não fornecido',
			})
		}

		const token = authHeader.substring(7)

		if (!activeTokens.has(token)) {
			return reply.status(401).send({
				error: 'Unauthorized',
				message: 'Token inválido ou expirado',
			})
		}
	})
}
