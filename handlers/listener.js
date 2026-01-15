const about = require("./funcs/about")
const { greeting } = require("./funcs/greetings")

const listener = (ctx) => {
    const msg = ctx.text.toLowerCase()

    if(msg.startsWith('приветствие')) return greeting(ctx)
    if(msg.startsWith('участник')) return about(ctx)
}

module.exports = {listener}