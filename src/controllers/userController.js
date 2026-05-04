const User = require('../models/User');
const BaseController = require('./BaseController');

class UserController extends BaseController {
  async getAllUsers(req, res) {
    try {
      const users = await User.find();
      const [firstUser] = users;

      const responseData = {
        count: users.length,
        data: users,
        firstUser: firstUser ? firstUser.name : null
      };

      return this.successResponse(res, 'Users retrieved successful', responseData, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error fetching users: ' + error.message, 500);
    }
  }

  async getUserById(req, res) {
    try {
      const { id } = req.params;
      const numericId = Number(id);
      if (!Number.isInteger(numericId) || numericId <= 0) {
        return this.successResponse(res, 'User not found', null, 200);
      }
      const user = await User.get(numericId);

      if (!user) {
        return this.successResponse(res, 'User not found', null, 200);
      }

      const { id: userId, name, created_at } = user;
      return this.successResponse(res, 'User retrieved successfully', { userId, name, created_at }, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error fetching user: ' + error.message, 500);
    }
  }

  async createUser(req, res) {
    try {
      const { name } = req.body;

      if (!name || name.trim() === '') {
        return this.successResponse(res, 'Name is required', null, 200);
      }

      const user = await User.create({ name: name.trim() });
      return this.successResponse(res, 'User created successfully', user, 201);
    } catch (error) {
      return this.errorResponse(res, 'Error creating user: ' + error.message, 500);
    }
  }

  async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;
      const numericId = Number(id);
      if (!Number.isInteger(numericId) || numericId <= 0) {
        return this.successResponse(res, 'User not found', null, 200);
      }

      if (!name || name.trim() === '') {
        return this.successResponse(res, 'Name is required', null, 200);
      }

      const updatedUser = await User.update(numericId, { name: name.trim() });

      if (!updatedUser) {
        return this.successResponse(res, 'User not found', null, 200);
      }

      return this.successResponse(res, 'User updated successfully', updatedUser, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error updating user: ' + error.message, 500);
    }
  }

  async deleteUser(req, res) {
    try {
      const { id } = req.params;
      const numericId = Number(id);
      if (!Number.isInteger(numericId) || numericId <= 0) {
        return this.successResponse(res, 'User not found (already deleted)', null, 200);
      }
      const deleted = await User.delete(numericId);

      if (!deleted) {
        // Keep DELETE idempotent: deleting a non-existing resource is still a success.
        return this.successResponse(res, 'User not found (already deleted)', null, 200);
      }

      // Verify it is really gone from DB
      const stillExists = await User.get(numericId);
      if (stillExists) {
        return this.errorResponse(res, 'Delete failed (record still exists)', 500);
      }

      return this.successResponse(res, 'User deleted successfully', { id: numericId, deleted: true }, 200);
    } catch (error) {
      return this.errorResponse(res, 'Error deleting user: ' + error.message, 500);
    }
  }
}

module.exports = UserController;
