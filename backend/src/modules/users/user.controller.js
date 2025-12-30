const userService = require('./user.service');
const { successResponse, errorResponse } = require('../../utils/response');

class UserController {
  async getAllUsers(req, res) {
    try {
      const { page, limit, role, isVerified } = req.query;
      const filters = {};
      if (role) filters.role = role;
      if (isVerified !== undefined) filters.isVerified = isVerified === 'true';

      const result = await userService.getAllUsers(filters, { page: parseInt(page) || 1, limit: parseInt(limit) || 10 });

      successResponse(res, 'Users retrieved successfully', result);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async getUserById(req, res) {
    try {
      const { userId } = req.params;
      const user = await userService.getUserById(userId);

      successResponse(res, 'User retrieved successfully', user);
    } catch (error) {
      errorResponse(res, error.message, 404);
    }
  }

  async updateUser(req, res) {
    try {
      const { userId } = req.params;
      const updateData = req.body;

      const user = await userService.updateUser(userId, updateData);

      successResponse(res, 'User updated successfully', user);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }

  async approveEducator(req, res) {
    try {
      const { userId } = req.params;

      const user = await userService.approveEducator(userId);

      successResponse(res, 'Educator approved successfully', user);
    } catch (error) {
      errorResponse(res, error.message);
    }
  }
}

module.exports = new UserController();