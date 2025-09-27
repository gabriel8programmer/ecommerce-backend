import { Schema, model, Document } from 'mongoose'

export interface IUser extends Document {
	name: string
	email: string
	password: string
	role: 'customer' | 'admin'
	isActive: boolean
	createdAt: Date
	updatedAt: Date
}

const userSchema = new Schema<IUser>(
	{
		name: {
			type: String,
			required: [true, 'Nome é obrigatório'],
			trim: true,
		},
		email: {
			type: String,
			required: [true, 'Email é obrigatório'],
			unique: true,
			lowercase: true,
			trim: true,
		},
		password: {
			type: String,
			required: [true, 'Senha é obrigatória'],
			minlength: 6,
		},
		role: {
			type: String,
			enum: ['customer', 'admin'],
			default: 'customer',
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

userSchema.index({ email: 1 })

export const User = model<IUser>('User', userSchema)
