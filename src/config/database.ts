import mongoose from 'mongoose'
import { logger } from './logger'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/virtual-store'

export const connectDatabase = async (): Promise<void> => {
	try {
		await mongoose.connect(MONGODB_URI)
		logger.info('✅ Conectado ao MongoDB com sucesso')
	} catch (error: any) {
		logger.error('❌ Erro ao conectar com MongoDB:', error)
		process.exit(1)
	}
}

export const disconnectDatabase = async (): Promise<void> => {
	try {
		await mongoose.disconnect()
		logger.info('✅ Desconectado do MongoDB')
	} catch (error: any) {
		logger.error('❌ Erro ao desconectar do MongoDB:')
	}
}
