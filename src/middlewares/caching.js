const redis = require('redis')
const User = require('../models/user.model')
const Todo = require('../models/todo.model')
const client = redis.createClient()


async function getCache() {
    const cached = await client.get('Users')
    if(cached) return JSON.parse(cached)

    const users = await User.find().limit(50)
    client.set('Users' , JSON.stringify(users) , 'EX' , 60)

    const todos = await Todo.find().limit(50)
    client.set('Todos' , JSON.stringify(todos) , 'EX' , 60)

    return { users, todos }
}

module.exports = {
    getCache
}