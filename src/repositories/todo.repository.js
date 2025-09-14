const Todo = require('../models/todo.model');

const page = 0
const limit = 10

class TodoRepository {
    async findAll() {
        return await Todo.find().sort({createdAt : -1}).skip(page * limit).limit(limit);
    }

    async findById(id) {
        return await Todo.findById(id);
    }

    async create(todoData) {
        const todo = new Todo(todoData);
        return await todo.save();
    }

    async update(id, todoData) {
        return await Todo.findByIdAndUpdate(id, todoData, { new: true });
    }

    async delete(id) {
        return await Todo.findByIdAndDelete(id);
    }

    async count() {
        return await Todo.countDocuments();
    }

    async findByStatus(done) {
        return await Todo.find({ done }).explain('executionStats');
    }
}

module.exports = new TodoRepository();
