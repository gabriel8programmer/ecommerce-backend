import { GenerateRefreshTokenUseCase } from '../usecases/generate-refresh-token-usecase'
import { RegisterUserUseCase } from '../usecases/register-user-usecase'
import { SignInUseCase } from '../usecases/signin-usecase'
import { SignOutUseCase } from '../usecases/signout-usecase'

// refresh token usecase
export const generateRefreshTokenUseCase = new GenerateRefreshTokenUseCase()

// auth usecases
export const registerUserUseCase = new RegisterUserUseCase()
export const signinUseCase = new SignInUseCase(generateRefreshTokenUseCase)
export const signoutUseCase = new SignOutUseCase()
