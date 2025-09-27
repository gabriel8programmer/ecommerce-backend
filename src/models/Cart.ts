import { Schema, model, Document, Types } from 'mongoose'

export interface ICartItem {
	product: Types.ObjectId
	quantity: number
	price: number
}

export interface ICart extends Document {
	userId: Types.ObjectId
	items: ICartItem[]
	total: number
	createdAt: Date
	updatedAt: Date
}

const cartItemSchema = new Schema<ICartItem>({
	product: {
		type: Schema.Types.ObjectId,
		ref: 'Product',
		required: [true, 'Produto é obrigatório'],
	},
	quantity: {
		type: Number,
		required: [true, 'Quantidade é obrigatória'],
		min: [1, 'Quantidade deve ser pelo menos 1'],
		default: 1,
	},
	price: {
		type: Number,
		required: [true, 'Preço é obrigatório'],
		min: [0, 'Preço não pode ser negativo'],
	},
})

const cartSchema = new Schema<ICart>(
	{
		userId: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: [true, 'Usuário é obrigatório'],
			unique: true,
		},
		items: [cartItemSchema],
		total: {
			type: Number,
			default: 0,
			min: 0,
		},
	},
	{
		timestamps: true,
	},
)

// Calcular total antes de salvar
cartSchema.pre('save', function (next) {
	this.total = this.items.reduce((sum, item) => sum + item.quantity * item.price, 0)
	next()
})

cartSchema.index({ userId: 1 })

export const Cart = model<ICart>('Cart', cartSchema)
