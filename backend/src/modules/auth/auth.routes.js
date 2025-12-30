// src/modules/auth/auth.routes.js
const express = require('express');
const passport = require('passport');
const authController = require('./auth.controller');
const { registerValidation, loginValidation } = require('./auth.validation');
const { authenticate } = require('../../middlewares/auth.middleware');
const { validationResult } = require('express-validator');

const router = express.Router();

/**
 * =========================
 * Validation Handler
 * =========================
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }

  next();
};

/**
 * =========================
 * PUBLIC AUTH ROUTES
 * =========================
 */

// Register
router.post(
  '/register',
  registerValidation,
  handleValidationErrors,
  authController.register
);

// Login
router.post(
  '/login',
  loginValidation,
  handleValidationErrors,
  authController.login
);

// Google OAuth
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
  '/google/callback',
  passport.authenticate('google', {
    failureRedirect: 'http://localhost:5173/login',
    session: false, // IMPORTANT
  }),
  authController.googleCallback
);

// Verify Email
router.get('/verify-email/:token', authController.verifyEmail);

// Refresh Token
router.post('/refresh', authController.refreshToken);

// Logout
router.post('/logout', authController.logout);

/**
 * =========================
 * PROTECTED ROUTES (JWT)
 * =========================
 */

router.get('/profile', authenticate, authController.getProfile);

module.exports = router;
