import { jsonSchemaTransform } from 'fastify-type-provider-zod'
import type { FastifyDynamicSwaggerOptions } from '@fastify/swagger'

export const swaggerOpenapiConfig: FastifyDynamicSwaggerOptions = {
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
					type: 'http' as const,
					scheme: 'bearer' as const,
					bearerFormat: 'JWT' as const,
				},
			},
		},
	},
	transform: jsonSchemaTransform,
}
