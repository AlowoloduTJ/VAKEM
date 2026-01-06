const { Setting } = require('../../models');
const { formatResponse, handleError } = require('../../utils/helpers');
const logger = require('../../utils/logger');
const { Op } = require('sequelize');

const getAllSettings = async (req, res) => {
  try {
    const { category } = req.query;
    const where = {};
    if (category) where.category = category;

    const settings = await Setting.findAll({
      where,
      order: [['category', 'ASC'], ['key', 'ASC']]
    });

    // Group settings by category
    const groupedSettings = settings.reduce((acc, setting) => {
      const category = setting.category || 'general';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(setting);
      return acc;
    }, {});

    res.json(formatResponse(groupedSettings, 'Settings retrieved successfully'));
  } catch (error) {
    logger.error('Get settings error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getSettingByKey = async (req, res) => {
  try {
    const { key } = req.params;
    const setting = await Setting.findOne({ where: { key } });

    if (!setting) {
      return res.status(404).json(formatResponse(null, 'Setting not found', 404));
    }

    res.json(formatResponse(setting, 'Setting retrieved successfully'));
  } catch (error) {
    logger.error('Get setting by key error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createSetting = async (req, res) => {
  try {
    const { key, value, category, description } = req.body;

    // Check if setting key already exists
    const existingSetting = await Setting.findOne({ where: { key } });
    if (existingSetting) {
      return res.status(400).json(formatResponse(null, 'Setting key already exists', 400));
    }

    const setting = await Setting.create({
      key,
      value,
      category: category || 'general',
      description
    });

    res.status(201).json(formatResponse(setting, 'Setting created successfully'));
  } catch (error) {
    logger.error('Create setting error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateSetting = async (req, res) => {
  try {
    const { key } = req.params;
    const { value, description, category } = req.body;

    const setting = await Setting.findOne({ where: { key } });
    if (!setting) {
      return res.status(404).json(formatResponse(null, 'Setting not found', 404));
    }

    await setting.update({
      value: value !== undefined ? value : setting.value,
      description: description !== undefined ? description : setting.description,
      category: category !== undefined ? category : setting.category
    });

    res.json(formatResponse(setting, 'Setting updated successfully'));
  } catch (error) {
    logger.error('Update setting error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteSetting = async (req, res) => {
  try {
    const { key } = req.params;

    const setting = await Setting.findOne({ where: { key } });
    if (!setting) {
      return res.status(404).json(formatResponse(null, 'Setting not found', 404));
    }

    // Prevent deleting critical system settings
    const criticalSettings = ['system_name', 'system_version', 'backup_enabled'];
    if (criticalSettings.includes(key)) {
      return res.status(400).json(formatResponse(null, 'Cannot delete critical system setting', 400));
    }

    await setting.destroy();
    res.json(formatResponse(null, 'Setting deleted successfully'));
  } catch (error) {
    logger.error('Delete setting error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateMultipleSettings = async (req, res) => {
  try {
    const { settings } = req.body; // Array of { key, value } objects

    if (!Array.isArray(settings) || settings.length === 0) {
      return res.status(400).json(formatResponse(null, 'Settings array is required', 400));
    }

    const updatePromises = settings.map(async ({ key, value }) => {
      const setting = await Setting.findOne({ where: { key } });
      if (setting) {
        return setting.update({ value });
      }
      return null;
    });

    await Promise.all(updatePromises);

    const updatedSettings = await Setting.findAll({
      where: {
        key: { [Op.in]: settings.map(s => s.key) }
      }
    });

    res.json(formatResponse(updatedSettings, 'Settings updated successfully'));
  } catch (error) {
    logger.error('Update multiple settings error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getSettingsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const settings = await Setting.findAll({
      where: { category },
      order: [['key', 'ASC']]
    });

    res.json(formatResponse(settings, 'Settings retrieved successfully'));
  } catch (error) {
    logger.error('Get settings by category error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllSettings,
  getSettingByKey,
  createSetting,
  updateSetting,
  deleteSetting,
  updateMultipleSettings,
  getSettingsByCategory
};
