'use strict'
require('dotenv').config()
const config = require('./config.json')
const {VK} = require('vk-io')
const {HearManager} = require('@vk-io/hear')
const { listener } = require('./handlers/listener')

const vk = new VK({
    token: config.token
})

const command = new HearManager()
vk.updates.on('message', listener)
vk.updates.start().then(() => console.log('Started!')).catch(e => console.log(e))