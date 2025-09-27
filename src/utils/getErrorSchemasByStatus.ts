import { ErrorSchema } from '../schemas/generic-schemas'

const errorDescriptions: Record<number, string> = {
	400: 'BAD REQUEST',
	401: 'UNAUTHORIZED',
	403: 'FORBIDDEN',
	409: 'CONFLICT',
}

export const getErrorSchemasByStatus = (
	...status: number[]
): Record<number, typeof ErrorSchema> => {
	const errorSchema = status.reduce((schemaObj: Record<number, any>, s: number) => {
		schemaObj[s] = ErrorSchema.default({
			status: s,
			message: 'AN UNKNOWN ERROR HAS OCCURRED',
			error: 'Generic Error',
			description: errorDescriptions[s],
		})

		return schemaObj
	}, {})

	return errorSchema
}
