const { AuditTrail, User } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createAuditTrail = async (trailData) => {
  try {
    return await AuditTrail.create(trailData);
  } catch (error) {
    logger.error('Create audit trail error:', error);
    throw error;
  }
};

const getAuditTrails = async (filters = {}) => {
  try {
    const where = {};
    if (filters.userId) where.userId = filters.userId;
    if (filters.action) where.action = filters.action;
    if (filters.entity) where.entity = filters.entity;
    if (filters.startDate && filters.endDate) {
      where.timestamp = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    return await AuditTrail.findAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['id', 'username', 'email'] }],
      order: [['timestamp', 'DESC']],
      limit: filters.limit || 100,
      offset: filters.offset || 0
    });
  } catch (error) {
    logger.error('Get audit trails error:', error);
    throw error;
  }
};

const getUserActivity = async (userId, filters = {}) => {
  try {
    const where = { userId };
    if (filters.startDate && filters.endDate) {
      where.timestamp = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    return await AuditTrail.findAll({
      where,
      order: [['timestamp', 'DESC']],
      limit: filters.limit || 100
    });
  } catch (error) {
    logger.error('Get user activity error:', error);
    throw error;
  }
};

module.exports = {
  createAuditTrail,
  getAuditTrails,
  getUserActivity
};
