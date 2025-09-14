const express = require("express");
const UserController = require("./controllers/user.controller");
const TodoController = require("./controllers/todo.controller");

const router = express.Router();

// Test endpoint
router.get('/test', (req, res) => {
    res.status(200).json({ 
        success: true, 
        message: 'Server is working!', 
        timestamp: new Date().toISOString() 
    });
});

// User routes
router.get('/users', UserController.getAllUsers);
router.get('/users/count', UserController.getUserCount);
router.get('/users/:id', UserController.getUserById);
router.post('/users', UserController.createUser);
router.put('/users/:id', UserController.updateUser);
router.delete('/users/:id', UserController.deleteUser);

// Todo routes
router.get('/todos', TodoController.getAllTodos);
router.get('/todos/count', TodoController.getTodoCount);
router.get('/todos/status', TodoController.getTodosByStatus);
router.get('/todos/:id', TodoController.getTodoById);
router.post('/todos', TodoController.createTodo);
router.put('/todos/:id', TodoController.updateTodo);
router.delete('/todos/:id', TodoController.deleteTodo);

module.exports = router;