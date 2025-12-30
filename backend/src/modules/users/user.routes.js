const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const { authenticate } = require('../../middlewares/auth.middleware');
const { requireRole } = require('../../middlewares/role.middleware');
const { updateUserValidation } = require('./user.validation');
const { validate } = require('../../middlewares/validation.middleware');

// All user routes require authentication
router.use(authenticate);

// Get all users (admin only)
router.get('/', requireRole(['admin']), userController.getAllUsers);

// Get user by ID
router.get('/:userId', userController.getUserById);

// Update user
router.put('/:userId', validate(updateUserValidation), userController.updateUser);

// Approve educator (admin only)
router.patch('/:userId/approve-educator', requireRole(['admin']), userController.approveEducator);

module.exports = router;