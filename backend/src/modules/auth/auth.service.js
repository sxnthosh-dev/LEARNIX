const User = require('../users/user.model');
const RefreshToken = require('./refresh-token.model');
const { hashPassword, comparePassword } = require('../../utils/hash');
const { generateAuthTokens, generateTokens } = require('../../utils/token');
const crypto = require('crypto');

class AuthService {
  async register(userData) {
    const { name, email, password, role = 'student' } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Generate email verification token
    const emailVerificationToken = crypto.randomBytes(32).toString('hex');
    const emailVerificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      emailVerified: false,
      isApproved: role !== 'instructor', // Instructors need approval
      emailVerificationToken,
      emailVerificationExpires,
    });

    // TODO: Send verification email
    // await this.sendVerificationEmail(user.email, emailVerificationToken);

    // Return user without password
    return user.toJSON();
  }

  async login(credentials, req) {
    const { email, password } = credentials;

    // Find user and include password for comparison
    const user = await User.findOne({
      where: { email },
      attributes: { include: ['password'] }
    });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Check password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Check if email is verified
    if (!user.emailVerified) {
      throw new Error('Please verify your email before logging in');
    }

    // Check if user is approved (for instructors)
    if (user.role === 'instructor' && !user.isApproved) {
      throw new Error('Your instructor account is pending approval');
    }

    // Check if user is active
    if (!user.isActive) {
      throw new Error('Account is deactivated');
    }

    // Generate tokens
    const tokens = await generateAuthTokens(user, req);

    // Return user and tokens
    return {
      user: user.toJSON(),
      tokens,
    };
  }

  async verifyEmail(token) {
    const user = await User.findOne({
      where: {
        emailVerificationToken: token,
        emailVerificationExpires: {
          [require('sequelize').Op.gt]: new Date()
        }
      }
    });

    if (!user) {
      throw new Error('Invalid or expired verification token');
    }

    user.emailVerified = true;
    user.emailVerificationToken = null;
    user.emailVerificationExpires = null;
    await user.save();

    return user;
  }

  async getUserById(userId) {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    return user.toJSON();
  }

  async refreshToken(token, req) {
    // Find the refresh token in database
    const refreshTokenDoc = await RefreshToken.findOne({
      where: {
        token,
        isRevoked: false,
        expiresAt: {
          [require('sequelize').Op.gt]: new Date()
        }
      }
    });

    if (!refreshTokenDoc) {
      throw new Error('Invalid or expired refresh token');
    }

    // Get the user
    const user = await User.findByPk(refreshTokenDoc.userId);
    if (!user || !user.isActive) {
      throw new Error('User not found or inactive');
    }

    // Revoke the old refresh token
    refreshTokenDoc.isRevoked = true;
    refreshTokenDoc.revokedAt = new Date();
    await refreshTokenDoc.save();

    // Generate new tokens
    const tokens = generateTokens(user);

    // Store new refresh token
    const newRefreshToken = crypto.randomBytes(64).toString('hex');
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await RefreshToken.create({
      token: newRefreshToken,
      userId: user.id,
      expiresAt,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    return {
      accessToken: tokens.accessToken,
      refreshToken: newRefreshToken
    };
  }

  async logout(refreshToken) {
    const tokenDoc = await RefreshToken.findOne({ where: { token: refreshToken } });
    if (tokenDoc) {
      tokenDoc.isRevoked = true;
      tokenDoc.revokedAt = new Date();
      await tokenDoc.save();
    }
  }

  async createUser(userData) {
    const { name, email, password, role = 'student', authProvider = 'email' } = userData;

    let hashedPassword = null;
    if (authProvider === 'email') {
      hashedPassword = await hashPassword(password);
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      authProvider,
      emailVerified: true,
      isApproved: true,
    });

    return user;
  }
}

module.exports = new AuthService();