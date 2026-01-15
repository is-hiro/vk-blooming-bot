import { getUserByUsername, warnUser } from '../../db/methods/user.js'

export const warn = async ctx => {
	const msg = ctx.text
	const splitted = msg.split(' ')
	const username = splitted[1].match(/id(\d+)/)

	if (!username) {
		return ctx.reply('*Введите @ пользователя*')
	}

	const user = await getUserByUsername(username[0])
	const warnCount = user.warns + 1

	await warnUser(user.id)

	if (warnCount >= 3) {
		return console.log('кик бля')
	}

	await ctx.reply(`Выдано предупреждение @${username[1]} (${warnCount}/3)`)
}
