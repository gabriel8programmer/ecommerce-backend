import { Schema, model, Document, Types } from 'mongoose'

export interface IProduct extends Document {
	name: string
	description: string
	price: number
	stock: number
	images: string[]
	category: Types.ObjectId
	product_colection?: Types.ObjectId
	isActive: boolean
	createdAt: Date
	updatedAt: Date
}

const productSchema = new Schema<IProduct>(
	{
		name: {
			type: String,
			required: [true, 'Nome do produto é obrigatório'],
			trim: true,
		},
		description: {
			type: String,
			required: [true, 'Descrição do produto é obrigatória'],
		},
		price: {
			type: Number,
			required: [true, 'Preço é obrigatório'],
			min: [0, 'Preço não pode ser negativo'],
		},
		stock: {
			type: Number,
			required: [true, 'Estoque é obrigatório'],
			min: [0, 'Estoque não pode ser negativo'],
			default: 0,
		},
		images: [
			{
				type: String,
				validate: {
					validator: (url: string) => {
						try {
							new URL(url)
							return true
						} catch {
							return false
						}
					},
					message: 'URL da imagem inválida',
				},
			},
		],
		category: {
			type: Schema.Types.ObjectId,
			ref: 'Category',
			required: [true, 'Categoria é obrigatória'],
		},
		product_colection: {
			type: Schema.Types.ObjectId,
			ref: 'Collection',
			required: false,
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

productSchema.index({ name: 'text', description: 'text' })
productSchema.index({ category: 1 })
productSchema.index({ collection: 1 })
productSchema.index({ isActive: 1 })

export const Product = model<IProduct>('Product', productSchema)
