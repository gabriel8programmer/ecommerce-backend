import { HttpError } from '../errors/HttpError'
import { IUser, User } from '../models/User'
import bcrypt from 'bcrypt'

interface RegisterUserUseCaseRequest {
	name: string
	email: string
	password?: string
	role: 'admin' | 'customer'
}

export class RegisterUserUseCase {
	async execute({ name, email, password, role }: RegisterUserUseCaseRequest): Promise<IUser> {
		const userAleadyExists = await User.findOne({ email })

		if (userAleadyExists) throw new HttpError(409, 'User already exists!', { error: 'HttpError' })

		const hashedPassword = await bcrypt.hash(password!, 12)

		// Criar usuário
		const user = new User({
			name,
			email,
			password: hashedPassword,
			role,
		})

		await user.save()

		// Remover password da resposta
		const userResponse = user.toObject()
		delete userResponse.password

		return userResponse
	}
}
