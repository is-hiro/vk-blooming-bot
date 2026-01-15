import dotenv from 'dotenv'
import { connect } from 'mongoose'
dotenv.config()

export const connectDB = async () => {
	try {
		await connect(process.env.MONGO_URL)
		console.log('Connected to MongoDB')
	} catch (err) {
		console.error('Connection error', err)
		process.exit(1)
	}
}
