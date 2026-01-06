const { User, Role } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const bcrypt = require('bcryptjs');
const config = require('../../config/server');

const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, roleId, status } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (roleId) where.roleId = roleId;
    if (status) where.status = status;

    const { count, rows } = await User.findAndCountAll({
      where,
      include: [{ model: Role, as: 'role' }],
      attributes: { exclude: ['password'] },
      limit: queryLimit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Users retrieved successfully'));
  } catch (error) {
    logger.error('Get users error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      include: [{ model: Role, as: 'role' }],
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json(formatResponse(null, 'User not found', 404));
    }

    res.json(formatResponse(user, 'User retrieved successfully'));
  } catch (error) {
    logger.error('Get user by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createUser = async (req, res) => {
  try {
    const {
      email,
      password,
      firstName,
      lastName,
      phone,
      roleId
    } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json(formatResponse(null, 'Email already exists', 400));
    }

    // Verify role exists
    const role = await Role.findByPk(roleId);
    if (!role) {
      return res.status(400).json(formatResponse(null, 'Invalid role', 400));
    }

    const user = await User.create({
      email,
      password,
      firstName,
      lastName,
      phone,
      roleId,
      status: 'active'
    });

    const createdUser = await User.findByPk(user.id, {
      include: [{ model: Role, as: 'role' }],
      attributes: { exclude: ['password'] }
    });

    res.status(201).json(formatResponse(createdUser, 'User created successfully'));
  } catch (error) {
    logger.error('Create user error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      email,
      password,
      firstName,
      lastName,
      phone,
      roleId,
      status
    } = req.body;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json(formatResponse(null, 'User not found', 404));
    }

    // Prevent self-deactivation
    if (status === 'inactive' && id === req.user.id) {
      return res.status(400).json(formatResponse(null, 'Cannot deactivate your own account', 400));
    }

    // Check email uniqueness if changed
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json(formatResponse(null, 'Email already exists', 400));
      }
    }

    // Verify role if changed
    if (roleId && roleId !== user.roleId) {
      const role = await Role.findByPk(roleId);
      if (!role) {
        return res.status(400).json(formatResponse(null, 'Invalid role', 400));
      }
    }

    const updateData = {
      email: email || user.email,
      firstName: firstName || user.firstName,
      lastName: lastName || user.lastName,
      phone: phone !== undefined ? phone : user.phone,
      roleId: roleId || user.roleId,
      status: status || user.status
    };

    // Only update password if provided
    if (password) {
      updateData.password = password;
    }

    await user.update(updateData);

    const updatedUser = await User.findByPk(id, {
      include: [{ model: Role, as: 'role' }],
      attributes: { exclude: ['password'] }
    });

    res.json(formatResponse(updatedUser, 'User updated successfully'));
  } catch (error) {
    logger.error('Update user error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent self-deletion
    if (id === req.user.id) {
      return res.status(400).json(formatResponse(null, 'Cannot delete your own account', 400));
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json(formatResponse(null, 'User not found', 404));
    }

    // Soft delete by setting status to inactive
    await user.update({ status: 'inactive' });

    res.json(formatResponse(null, 'User deactivated successfully'));
  } catch (error) {
    logger.error('Delete user error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const resetUserPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;

    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json(formatResponse(null, 'Password must be at least 6 characters', 400));
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json(formatResponse(null, 'User not found', 404));
    }

    await user.update({ password: newPassword });

    res.json(formatResponse(null, 'Password reset successfully'));
  } catch (error) {
    logger.error('Reset password error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getUserActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const { AuditTrail } = require('../../models');
    const activities = await AuditTrail.findAndCountAll({
      where: { userId: id },
      limit: queryLimit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json(formatResponse({
      items: activities.rows,
      pagination: {
        total: activities.count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(activities.count / queryLimit)
      }
    }, 'User activity retrieved successfully'));
  } catch (error) {
    logger.error('Get user activity error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  resetUserPassword,
  getUserActivity
};
