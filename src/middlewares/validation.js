const Joi = require("joi");

const userSchema = Joi.object({
    name : Joi.string().required(),
    email : Joi.string().email().required(),
    password : Joi.string().min(5).required()
})

const todoSchema = Joi.object({
    title : Joi.string().required(),
    done : Joi.boolean().default(false),
})

module.exports = {
    userSchema,
    todoSchema
}