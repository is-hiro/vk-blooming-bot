const about = (ctx) => {
    const id = ctx.senderId
    const msg = ctx.text
    const splitted = msg.split(' ')
    const account = splitted[1]
    if(account){
        // *запрос к бд по @ и поиск основной инфы от пользователя*

        return ctx.reply('*Информация о пользователе* ' + account)
    }
        // *запрос к бд по senderId и поиск основной инфы от пользователя*


    return ctx.reply('*Информация о пользователе* ' + id)
}

module.exports = about