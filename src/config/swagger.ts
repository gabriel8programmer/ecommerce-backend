import { FastifySwaggerUiOptions } from '@fastify/swagger-ui'
import { FastifyDynamicSwaggerOptions } from '@fastify/swagger'
import { jsonSchemaTransform } from 'fastify-type-provider-zod'

export const swaggerOptions: FastifyDynamicSwaggerOptions = {
	openapi: {
		info: {
			title: 'Virtual Store API',
			description: 'API para uma loja virtual simples',
			version: '1.0.0',
		},
		servers: [
			{
				url: 'http://localhost:3333',
				description: 'Servidor local',
			},
		],
		components: {
			securitySchemes: {
				bearerAuth: {
					type: 'http',
					scheme: 'bearer',
					bearerFormat: 'JWT',
				},
			},
		},
	},
	transform: jsonSchemaTransform,
}

export const swaggerUiOptions: FastifySwaggerUiOptions = {
	routePrefix: '/docs',
}
