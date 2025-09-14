const userService = require('../services/user.service');
const { successResponse, errorResponse } = require('../utils/response');

const getAllUsers = async (req, res) => {
    try {
        const result = await userService.getAllUsers();
        if (result.success) {
            return successResponse(res, 200, result.data, 'Users retrieved successfully');
        } else {
            return errorResponse(res, 400, result.error);
        }
    } catch (error) {
        console.error('Error in getAllUsers:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await userService.getUserById(id);
        if (result.success) {
            return successResponse(res, 200, result.data, 'User retrieved successfully');
        } else {
            return errorResponse(res, 404, result.error);
        }
    } catch (error) {
        console.error('Error in getUserById:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const createUser = async (req, res) => {
    try {
        const result = await userService.createUser(req.body);
        if (result.success) {
            return successResponse(res, 201, result.data, 'User created successfully');
        } else {
            return errorResponse(res, 400, result.error);
        }
    } catch (error) {
        console.error('Error in createUser:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await userService.updateUser(id, req.body);
        if (result.success) {
            return successResponse(res, 200, result.data, 'User updated successfully');
        } else {
            return errorResponse(res, 400, result.error);
        }
    } catch (error) {
        console.error('Error in updateUser:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await userService.deleteUser(id);
        if (result.success) {
            return successResponse(res, 200, null, result.message);
        } else {
            return errorResponse(res, 404, result.error);
        }
    } catch (error) {
        console.error('Error in deleteUser:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

const getUserCount = async (req, res) => {
    try {
        const result = await userService.getUserCount();
        if (result.success) {
            return successResponse(res, 200, result.data, 'User count retrieved successfully');
        } else {
            return errorResponse(res, 500, result.error);
        }
    } catch (error) {
        console.error('Error in getUserCount:', error);
        return errorResponse(res, 500, 'Internal server error', error);
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUserCount
};