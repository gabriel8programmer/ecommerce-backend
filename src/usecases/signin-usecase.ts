import { HttpError } from '../errors/HttpError'
import { User } from '../models/User'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'
import { GenerateRefreshTokenUseCase } from './generate-refresh-token-usecase'

interface SignInUseCaseRequest {
	email: string
	password: string
}

interface SignInUseCaseResponse {
	refreshToken: string
	accessToken: string
	message?: string
}

export class SignInUseCase {
	constructor(private readonly generateRefreshTokenUseCase: GenerateRefreshTokenUseCase) {}

	async execute({ email, password }: SignInUseCaseRequest): Promise<SignInUseCaseResponse> {
		//validate email
		const user = await User.findOne({ email })
		if (!user) throw new HttpError(401, 'Invalid email or password!')

		//validate password
		const validPassword = await bcrypt.compare(password, user.password!)
		if (!validPassword) throw new HttpError(401, 'Invalid email or password!')

		//create jwt
		const jwtSecretKey = process.env.JWT_SECRET_KEY || 'JWT_SECRET_KEY'
		const accessToken = jwt.sign({ id: user.id }, jwtSecretKey, { expiresIn: '1d' })

		// create refresh token
		const { token: refreshToken } = await this.generateRefreshTokenUseCase.execute({
			userId: user.id,
		})

		return { accessToken, refreshToken, message: 'Login successfuly!' }
	}
}
