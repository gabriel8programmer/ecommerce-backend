import { fastify } from 'fastify'
import { connectDatabase, disconnectDatabase } from './config/database'
import { logger } from './config/logger'
import { swaggerOpenapiConfig } from './config/swagger'
import { validatorCompiler, serializerCompiler, ZodTypeProvider } from 'fastify-type-provider-zod'

import { fastifySwagger } from '@fastify/swagger'
import { fastifySwaggerUi } from '@fastify/swagger-ui'
import { authRoutes } from './router/auth'

const app = fastify({
	logger: true,
}).withTypeProvider<ZodTypeProvider>()

// Configurar compiladores Zod
app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

// Registrar swagger
app.register(fastifySwagger, swaggerOpenapiConfig)
app.register(fastifySwaggerUi, { routePrefix: '/docs' })

// Health check endpoint
app.get('/health', async (request, reply) => {
	return { status: 'OK', timestamp: new Date().toISOString() }
})

// Aqui vai todas as rotas da aplicação
app.register(authRoutes, { prefix: '/api/v1' })

const startServer = async (): Promise<void> => {
	try {
		const port = parseInt(process.env.PORT || '3333')
		const host = process.env.HOST || '0.0.0.0'

		// Conectar ao banco de dados
		await connectDatabase()

		// Iniciar servidor
		await app.listen({ port, host })

		logger.info(`🚀 Servidor rodando em http://${host}:${port}`)
		logger.info(`📚 Documentação disponível em http://${host}:${port}/docs`)
	} catch (error: any) {
		logger.error('❌ Erro ao iniciar servidor:', error)
		console.log(error)
		process.exit(1)
	}
}

// Graceful shutdown
const gracefulShutdown = async (signal: string): Promise<void> => {
	logger.info(`📞 Recebido ${signal}, encerrando servidor...`)

	try {
		await app.close()
		await disconnectDatabase()
		logger.info('✅ Servidor encerrado com sucesso')
		process.exit(0)
	} catch (error: any) {
		logger.error('❌ Erro durante encerramento:', error)
		process.exit(1)
	}
}

// Capturar sinais de encerramento
process.on('SIGINT', () => gracefulShutdown('SIGINT'))
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))

// Iniciar aplicação
if (require.main === module) {
	startServer()
}

export { app }
