import { getFullInfo } from '../../vk.utils.js'
import User from '../models/user.js'

export const getUser = async id => await User.findOne({ id: id })
export const getUserByUsername = async username =>
	await User.findOne({ screen_name: username })

export const createUser = async data => {
	await User.create(data)
}

export const checkUser = async ctx => {
	const user = await getUser(ctx.senderId)

	if (!user) {
		const userData = await getFullInfo(ctx.senderId)
		await createUser(userData)
	}
}

export const warnUser = async id =>
	await User.findOneAndUpdate({ id }, { $inc: { warns: 1 } })
