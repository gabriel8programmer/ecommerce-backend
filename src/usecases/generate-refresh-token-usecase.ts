import { HttpError } from '../errors/HttpError'
import { IRefreshToken, RefreshToken } from '../models/RefreshToken'
import { User } from '../models/User'

import { v4 as uuidv4 } from 'uuid'

interface GenerateRefreshTokenUseCaseRequest {
	userId: string
}

export class GenerateRefreshTokenUseCase {
	async execute({ userId }: GenerateRefreshTokenUseCaseRequest): Promise<IRefreshToken> {
		const user = await User.findOne({ id: userId })
		if (!user) throw new HttpError(404, 'User not found!')

		// create a new refresh token
		const newRefreshToken = new RefreshToken({
			userId,
			token: uuidv4(),
		})

		await newRefreshToken.save()

		const refreshToken = newRefreshToken.toObject()
		return refreshToken
	}
}
