const jwt = require('jsonwebtoken');
const { User } = require('../../models/auth/User');
const { Session } = require('../../models/auth/Session');
const config = require('../../config/server');
const { formatResponse, handleError } = require('../../utils/helpers');
const logger = require('../../utils/logger');

const generateToken = (userId) => {
  return jwt.sign({ userId }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
};

const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, config.jwtRefreshSecret, { expiresIn: config.jwtRefreshExpiresIn });
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ 
      where: { email },
      include: ['role']
    });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json(formatResponse(null, 'Invalid email or password', 401));
    }

    if (user.status !== 'active') {
      return res.status(403).json(formatResponse(null, 'Account is inactive', 403));
    }

    const token = generateToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    await Session.create({
      userId: user.id,
      token: refreshToken,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    user.lastLogin = new Date();
    await user.save();

    const userData = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role
    };

    res.json(formatResponse({
      user: userData,
      token,
      refreshToken
    }, 'Login successful'));
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const logout = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (token) {
      await Session.update(
        { isActive: false },
        { where: { token } }
      );
    }

    res.json(formatResponse(null, 'Logout successful'));
  } catch (error) {
    logger.error('Logout error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: ['role'],
      attributes: { exclude: ['password'] }
    });

    res.json(formatResponse(user, 'User retrieved successfully'));
  } catch (error) {
    logger.error('Get current user error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  login,
  logout,
  getCurrentUser
};
