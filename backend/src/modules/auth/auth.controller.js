// src/modules/auth/auth.controller.js

const authService = require('./auth.service');
const { successResponse, errorResponse } = require('../../utils/response');
const { generateAuthTokens } = require('../../utils/token');

class AuthController {
  // ======================
  // REGISTER
  // ======================
  async register(req, res) {
    try {
      const user = await authService.register(req.body);

      return successResponse(
        res,
        'User registered successfully. Please verify your email.',
        user,
        201
      );
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  // ======================
  // LOGIN
  // ======================
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return errorResponse(res, 'Email and password are required', 400);
      }

      const result = await authService.login({ email, password }, req);

      return successResponse(res, 'Login successful', result);
    } catch (error) {
      const statusCode =
        error.message === 'Invalid credentials' ||
        error.message === 'Email not verified'
          ? 401
          : 500;

      return errorResponse(res, error.message, statusCode);
    }
  }

  // ======================
  // GOOGLE CALLBACK
  // ======================
  async googleCallback(req, res) {
    try {
      const { user } = req;

      const tokens = await generateAuthTokens(user, req);

      // redirect to frontend
      res.redirect(
        `http://localhost:5173/login?token=${tokens.accessToken}&refreshToken=${tokens.refreshToken}`
      );
    } catch (error) {
      return errorResponse(res, error.message, 401);
    }
  }

  // ======================
  // VERIFY EMAIL
  // ======================
  async verifyEmail(req, res) {
    try {
      const { token } = req.params;
      const user = await authService.verifyEmail(token);

      return successResponse(res, 'Email verified successfully', user);
    } catch (error) {
      return errorResponse(res, error.message, 400);
    }
  }

  // ======================
  // REFRESH TOKEN
  // ======================
  async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return errorResponse(res, 'Refresh token required', 400);
      }

      const result = await authService.refreshToken(refreshToken, req);

      return successResponse(res, 'Token refreshed successfully', result);
    } catch (error) {
      return errorResponse(res, 'Invalid refresh token', 401);
    }
  }

  // ======================
  // LOGOUT
  // ======================
  async logout(req, res) {
    try {
      const { refreshToken } = req.body;

      if (refreshToken) {
        await authService.logout(refreshToken);
      }

      return successResponse(res, 'Logged out successfully');
    } catch (error) {
      return errorResponse(res, 'Logout failed', 500);
    }
  }

  // ======================
  // PROFILE
  // ======================
  async getProfile(req, res) {
    try {
      return successResponse(res, 'Profile fetched successfully', req.user);
    } catch (error) {
      return errorResponse(res, 'Unable to fetch profile', 500);
    }
  }
}

module.exports = new AuthController();
