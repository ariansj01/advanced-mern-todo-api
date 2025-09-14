const mongoose = require("mongoose");

const TodoSchema = mongoose.Schema({
    title: {
        type : String,
        require: true
    },
    done: {
        type : Boolean,
        default : false
    }
})

TodoSchema.index({title : 1})
TodoSchema.index({done : 1})

const Todo = mongoose.model('Todo', TodoSchema);

module.exports = Todo;