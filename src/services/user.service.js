const bcrypt = require('bcrypt');
const userRepository = require('../repositories/user.repository');
const { validateEmail, validatePassword, validateName, validateId } = require('../utils/validation');

class UserService {
    async getAllUsers() {
        try {
            const users = await userRepository.findAll();
            return { success: true, data: users };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async getUserById(id) {
        try {
            if (!validateId(id)) {
                return { success: false, error: 'Invalid user ID format' };
            }

            const user = await userRepository.findById(id);
            if (!user) {
                return { success: false, error: 'User not found' };
            }

            return { success: true, data: user };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async createUser(userData) {
        try {
            const { name, email, password } = userData;

            // Validation
            if (!validateName(name)) {
                return { success: false, error: 'Name must be at least 2 characters long' };
            }

            if (!validateEmail(email)) {
                return { success: false, error: 'Invalid email format' };
            }

            if (!validatePassword(password)) {
                return { success: false, error: 'Password must be at least 6 characters long' };
            }

            // Check if user already exists
            const existingUser = await userRepository.findByEmail(email);
            if (existingUser) {
                return { success: false, error: 'User with this email already exists' };
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            const newUser = await userRepository.create({
                name,
                email,
                password: hashedPassword
            });

            // Remove password from response
            const { password: _, ...userWithoutPassword } = newUser.toObject();

            return { success: true, data: userWithoutPassword };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async updateUser(id, userData) {
        try {
            if (!validateId(id)) {
                return { success: false, error: 'Invalid user ID format' };
            }

            const { name, email, password } = userData;
            const updateData = {};

            if (name) {
                if (!validateName(name)) {
                    return { success: false, error: 'Name must be at least 2 characters long' };
                }
                updateData.name = name;
            }

            if (email) {
                if (!validateEmail(email)) {
                    return { success: false, error: 'Invalid email format' };
                }
                
                // Check if email is already taken by another user
                const existingUser = await userRepository.findByEmail(email);
                if (existingUser && existingUser._id.toString() !== id) {
                    return { success: false, error: 'Email is already taken by another user' };
                }
                updateData.email = email;
            }

            if (password) {
                if (!validatePassword(password)) {
                    return { success: false, error: 'Password must be at least 6 characters long' };
                }
                updateData.password = await bcrypt.hash(password, 10);
            }

            const updatedUser = await userRepository.update(id, updateData);
            if (!updatedUser) {
                return { success: false, error: 'User not found' };
            }

            // Remove password from response
            const { password: _, ...userWithoutPassword } = updatedUser.toObject();

            return { success: true, data: userWithoutPassword };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async deleteUser(id) {
        try {
            if (!validateId(id)) {
                return { success: false, error: 'Invalid user ID format' };
            }

            const deletedUser = await userRepository.delete(id);
            if (!deletedUser) {
                return { success: false, error: 'User not found' };
            }

            return { success: true, message: 'User deleted successfully' };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async getUserCount() {
        try {
            const count = await userRepository.count();
            return { success: true, data: { count } };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}

module.exports = new UserService();
