import { checkUser } from '../db/methods/user.js'
import { about } from './funcs/about.js'
import { greeting } from './funcs/greetings.js'
import { warn } from './funcs/warns.js'

export const listener = async ctx => {
	console.log(ctx)
	if (!ctx.text) return next()

	await checkUser(ctx)

	const msg = ctx.text.toLowerCase().trim()

	if (msg.startsWith('приветствие')) {
		greeting(ctx)
	}

	if (msg.startsWith('участник')) {
		about(ctx)
	}
	if (msg.startsWith('пред')) {
		warn(ctx)
	}
}
