import { Schema, model, Document } from 'mongoose'

export interface ICollection extends Document {
	name: string
	description?: string
	isActive: boolean
	createdAt: Date
	updatedAt: Date
}

const collectionSchema = new Schema<ICollection>(
	{
		name: {
			type: String,
			required: [true, 'Nome da coleção é obrigatório'],
			unique: true,
			trim: true,
		},
		description: {
			type: String,
			trim: true,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
	},
	{
		timestamps: true,
	},
)

collectionSchema.index({ name: 1 })

export const Collection = model<ICollection>('Collection', collectionSchema)
