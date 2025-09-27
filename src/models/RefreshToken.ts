import { Document, model, Schema, Types } from 'mongoose'
import dayjs from 'dayjs'

export interface IRefreshToken extends Document {
	userId: Types.ObjectId
	token: string
	expiresAt?: number
	createdAt: Date
}

const refreshTokenSchema = new Schema<IRefreshToken>(
	{
		userId: {
			type: Schema.Types.ObjectId,
			required: true,
			ref: 'User',
		},
		token: {
			type: String,
			required: true,
		},
		expiresAt: {
			type: Number,
			default: dayjs().add(30, 'd').unix(),
		},
	},
	{
		timestamps: true,
	},
)

export const RefreshToken = model<IRefreshToken>('RefreshToken', refreshTokenSchema)
