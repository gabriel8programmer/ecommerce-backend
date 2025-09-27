// routes/authRoutes.ts
import { FastifyRequest, FastifyReply } from 'fastify'
import { User } from '../models/User'
import { AuthUseCases } from '../usecases/authUseCases'
import {
	RegisterUserSchema,
	LoginUserSchema,
	UserResponseSchema,
	type RegisterUserInput,
	type LoginUserInput,
} from '../schemas/user'
import { FastifyTypedInstance } from '../types/fastify'

export async function authRoutes(fastify: FastifyTypedInstance) {
	// Armazenamento simples de tokens (em produção use Redis)
	const activeTokens = new Set<string>()

	// Rota de Registro
	fastify.route({
		method: 'POST',
		url: '/register',
		schema: {
			tags: ['Authentication'],
			summary: 'Registrar um novo usuário',
			description: 'Cria uma nova conta de usuário no sistema',
			body: RegisterUserSchema,
			response: {
				201: UserResponseSchema,
				400: {
					type: 'object',
					properties: {
						error: { type: 'string' },
						message: { type: 'string' },
					},
				},
				409: {
					type: 'object',
					properties: {
						error: { type: 'string' },
						message: { type: 'string' },
					},
				},
			},
		},
		handler: async (request: FastifyRequest<{ Body: RegisterUserInput }>, reply: FastifyReply) => {
			try {
				const { name, email, password, role } = request.body

				// Verificar se usuário já existe
				const existingUser = await User.findOne({ email })
				if (existingUser) {
					return reply.status(409).send({
						error: 'Conflict',
						message: 'Usuário já existe com este email',
					})
				}

				// Hash da senha
				const hashedPassword = await AuthUseCases.hashPassword(password!)

				// Criar usuário
				const user = new User({
					name,
					email,
					password: hashedPassword,
					role,
				})

				await user.save()

				// Remover password da resposta
				const userResponse = user.toObject()
				delete userResponse.password

				reply.status(201).send(userResponse)
			} catch (error) {
				reply.status(400).send({
					error: 'Bad Request',
					message: 'Erro ao criar usuário',
				})
			}
		},
	})

	// Rota de Login
	fastify.route({
		method: 'POST',
		url: '/signin',
		schema: {
			tags: ['Authentication'],
			summary: 'Login de usuário',
			description: 'Autentica um usuário e retorna um token de acesso',
			body: LoginUserSchema,
			response: {
				200: {
					type: 'object',
					properties: {
						user: UserResponseSchema,
						token: { type: 'string' },
					},
				},
				400: {
					type: 'object',
					properties: {
						error: { type: 'string' },
						message: { type: 'string' },
					},
				},
				401: {
					type: 'object',
					properties: {
						error: { type: 'string' },
						message: { type: 'string' },
					},
				},
			},
		},
		handler: async (request: FastifyRequest<{ Body: LoginUserInput }>, reply: FastifyReply) => {
			try {
				const { email, password } = request.body

				// Buscar usuário
				const user = await User.findOne({ email, isActive: true })
				if (!user) {
					return reply.status(401).send({
						error: 'Unauthorized',
						message: 'Credenciais inválidas',
					})
				}

				// Verificar senha
				if (user.password) {
					const isValidPassword = await AuthUseCases.verifyPassword(
						password as string,
						user.password,
					)
					if (!isValidPassword) {
						return reply.status(401).send({
							error: 'Unauthorized',
							message: 'Credenciais inválidas',
						})
					}
				}

				// Gerar token
				const token = AuthUseCases.generateToken(user)
				activeTokens.add(token)

				// Remover password da resposta
				const userResponse = user.toObject()
				delete userResponse.password

				reply.send({
					user: userResponse,
					token,
				})
			} catch (error) {
				reply.status(400).send({
					error: 'Bad Request',
					message: 'Erro ao fazer login',
				})
			}
		},
	})

	// Rota de Logout
	fastify.route({
		method: 'POST',
		url: '/signout',
		schema: {
			tags: ['Authentication'],
			summary: 'Logout de usuário',
			description: 'Invalida o token de acesso do usuário',
			headers: {
				type: 'object',
				properties: {
					authorization: { type: 'string' },
				},
				required: ['authorization'],
			},
			response: {
				200: {
					type: 'object',
					properties: {
						message: { type: 'string' },
					},
				},
				401: {
					type: 'object',
					properties: {
						error: { type: 'string' },
						message: { type: 'string' },
					},
				},
			},
		},
		handler: async (request: FastifyRequest, reply: FastifyReply) => {
			try {
				const authHeader = request.headers.authorization

				if (!authHeader || !authHeader.startsWith('Bearer ')) {
					return reply.status(401).send({
						error: 'Unauthorized',
						message: 'Token não fornecido',
					})
				}

				const token = authHeader.substring(7)

				// Remover token da lista de tokens ativos
				if (activeTokens.has(token)) {
					activeTokens.delete(token)
				}

				reply.send({
					message: 'Logout realizado com sucesso',
				})
			} catch (error) {
				reply.status(400).send({
					error: 'Bad Request',
					message: 'Erro ao fazer logout',
				})
			}
		},
	})

	// Middleware de autenticação (opcional, para uso futuro)
	fastify.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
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
