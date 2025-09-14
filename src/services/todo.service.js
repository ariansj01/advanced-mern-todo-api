const todoRepository = require('../repositories/todo.repository');
const { validateTitle, validateId } = require('../utils/validation');

class TodoService {
    async getAllTodos() {
        try {
            const todos = await todoRepository.findAll();
            return { success: true, data: todos };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async getTodoById(id) {
        try {
            if (!validateId(id)) {
                return { success: false, error: 'Invalid todo ID format' };
            }

            const todo = await todoRepository.findById(id);
            if (!todo) {
                return { success: false, error: 'Todo not found' };
            }

            return { success: true, data: todo };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async createTodo(todoData) {
        try {
            const { title, done = false } = todoData;

            // Validation
            if (!validateTitle(title)) {
                return { success: false, error: 'Title is required and must not be empty' };
            }

            const newTodo = await todoRepository.create({
                title: title.trim(),
                done: Boolean(done)
            });

            return { success: true, data: newTodo };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async updateTodo(id, todoData) {
        try {
            if (!validateId(id)) {
                return { success: false, error: 'Invalid todo ID format' };
            }

            const { title, done } = todoData;
            const updateData = {};

            if (title !== undefined) {
                if (!validateTitle(title)) {
                    return { success: false, error: 'Title is required and must not be empty' };
                }
                updateData.title = title.trim();
            }

            if (done !== undefined) {
                updateData.done = Boolean(done);
            }

            const updatedTodo = await todoRepository.update(id, updateData);
            if (!updatedTodo) {
                return { success: false, error: 'Todo not found' };
            }

            return { success: true, data: updatedTodo };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async deleteTodo(id) {
        try {
            if (!validateId(id)) {
                return { success: false, error: 'Invalid todo ID format' };
            }

            const deletedTodo = await todoRepository.delete(id);
            if (!deletedTodo) {
                return { success: false, error: 'Todo not found' };
            }

            return { success: true, message: 'Todo deleted successfully' };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async getTodosByStatus(done) {
        try {
            const todos = await todoRepository.findByStatus(Boolean(done));
            return { success: true, data: todos };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async getTodoCount() {
        try {
            const count = await todoRepository.count();
            return { success: true, data: { count } };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}

module.exports = new TodoService();
