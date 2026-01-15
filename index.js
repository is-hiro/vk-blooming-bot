import dotenv from 'dotenv'
import { VK } from 'vk-io'
import { connectDB } from './db/connect.js'
import { listener } from './handlers/listener.js'

dotenv.config()

export const vk = new VK({
	token: process.env.TOKEN,
})

vk.updates.on('message_new', listener)
vk.updates
	.start()
	.then(async () => {
		console.log('Bot Started!')
		await connectDB()
	})
	.catch(e => console.log(e))
