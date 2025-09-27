import { HttpError } from '../errors/HttpError'
import { RefreshToken } from '../models/RefreshToken'
import { User } from '../models/User'

interface SignOutUseCaseRequest {
	token: string
}

export class SignOutUseCase {
	async execute({ token }: SignOutUseCaseRequest): Promise<void> {
		// validate user
		const refreshTokens = await RefreshToken.find({ token })
		if (!refreshTokens || refreshTokens.length === 0) throw new HttpError(404, 'Token not found!')

		// delete refresh token
		await RefreshToken.deleteMany({ token })
	}
}
