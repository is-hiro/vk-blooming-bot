const greeting = (ctx) => {
    const msg = ctx.text
    const splitted = msg.split(' ')
    const operation = splitted[1]?.toLowerCase()
    
    if(!operation){
        return ctx.reply('*Текст приветствия*')
    }
    if(operation === 'изменить'){
        const newMessage = splitted[2]
        if(!newMessage){
            return ctx.reply('Отправьте новое приветствие в формате Приветствие изменить *Текст*')
        }
        console.log('Новое приветствие' + newMessage)
        return ctx.reply('Приветствие обновлено')
    }
}

module.exports = {
    greeting
}