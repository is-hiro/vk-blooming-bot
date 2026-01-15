import { vk } from './index.js'

export const getFullInfo = async id => {
	const users = await vk.api.users.get({
		user_ids: id,
		fields: 'screen_name',
		lang: 'ru',
	})
	console.log(users)
	return users[0]
}
