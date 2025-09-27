// usecases/authUseCases.ts
import bcrypt from 'bcrypt'
import { IUser } from '../models/User'

export class AuthUseCases {
	// Hash password
	static async hashPassword(password: string): Promise<string> {
		const saltRounds = 12
		return await bcrypt.hash(password, saltRounds)
	}

	// Verify password
	static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
		return await bcrypt.compare(plainPassword, hashedPassword)
	}

	// Generate token (simplificado - você pode usar JWT depois)
	static generateToken(user: Omit<IUser, 'password'>): string {
		// Aqui você pode implementar JWT
		return `token-${user._id}-${Date.now()}`
	}
}
