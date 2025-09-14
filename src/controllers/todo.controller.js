const { todoSchema } = require('../middlewares/validation');
const todoService = require('../services/todo.service');
const { successResponse, errorResponse } = require('../utils/response');
const { notify } = require('../utils/todoEmitter');

const getAllTodos = async (req, res) => {
    try {
        const result = await todoService.getAllTodos();
        if (result.success) {
            return successResponse(res, 200, result.data, 'Todos retrieved successfully');
        } else {
            return errorResponse(res, 400, result.error);
        }
    } catch (error) {
        console.error('Error in getAllTodos:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const getTodoById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await todoService.getTodoById(id);
        if (result.success) {
            return successResponse(res, 200, result.data, 'Todo retrieved successfully');
        } else {
            return errorResponse(res, 404, result.error);
        }
    } catch (error) {
        console.error('Error in getTodoById:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const createTodo = async (req, res) => {
    try {
        const { error } = todoSchema.validate(req.body)
        if(error){
            return errorResponse(res, 400, error);
        }
        const result = await todoService.createTodo(req.body);
        if (result.success) {
            // Emit event when todo is created
            notify('todoCreated', result.data);
            return successResponse(res, 201, result.data, 'Todo created successfully');
        } else {
            return errorResponse(res, 400, result.error);
        }
    } catch (error) {
        console.error('Error in createTodo:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await todoService.updateTodo(id, req.body);
        if (result.success) {
            // Emit event when todo is updated
            notify('todoUpdated', result.data);
            return successResponse(res, 200, result.data, 'Todo updated successfully');
        } else {
            return errorResponse(res, 400, result.error);
        }
    } catch (error) {
        console.error('Error in updateTodo:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await todoService.deleteTodo(id);
        if (result.success) {
            // Emit event when todo is deleted
            notify('todoDeleted', { id });
            return successResponse(res, 200, null, result.message);
        } else {
            return errorResponse(res, 404, result.error);
        }
    } catch (error) {
        console.error('Error in deleteTodo:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const getTodosByStatus = async (req, res) => {
    try {
        const { done } = req.query;
        const result = await todoService.getTodosByStatus(done);
        if (result.success) {
            return successResponse(res, 200, result.data, 'Todos retrieved successfully');
        } else {
            return errorResponse(res, 400, result.error);
        }
    } catch (error) {
        console.error('Error in getTodosByStatus:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const getTodoCount = async (req, res) => {
    try {
        const result = await todoService.getTodoCount();
        if (result.success) {
            return successResponse(res, 200, result.data, 'Todo count retrieved successfully');
        } else {
            return errorResponse(res, 500, result.error);
        }
    } catch (error) {
        console.error('Error in getTodoCount:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
    getTodosByStatus,
    getTodoCount
};