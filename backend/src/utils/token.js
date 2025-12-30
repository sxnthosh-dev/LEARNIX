const { generateAccessToken, generateRefreshToken } = require('../config/jwt');
const RefreshToken = require('../modules/auth/refresh-token.model');

const generateTokens = (user) => {
  const payload = {
    sub: user.id.toString(),
    email: user.email,
    role: user.role,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return { accessToken, refreshToken };
};

const storeRefreshToken = async (userId, token, req) => {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

  await RefreshToken.create({
    token,
    userId,
    expiresAt,
    ipAddress: req.ip,
    userAgent: req.get('User-Agent')
  });
};

const generateAuthTokens = async (user, req) => {
  const tokens = generateTokens(user);
  await storeRefreshToken(user.id, tokens.refreshToken, req);
  return tokens;
};

module.exports = {
  generateTokens,
  generateAuthTokens,
};