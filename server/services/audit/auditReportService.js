const { AuditTrail, SystemLog, ComplianceItem } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const getComplianceReport = async (startDate, endDate) => {
  try {
    const items = await ComplianceItem.findAll({
      where: { isActive: true }
    });

    const compliant = items.filter(i => i.compliant).length;
    const nonCompliant = items.filter(i => !i.compliant).length;
    const overallScore = items.length > 0 ? (compliant / items.length) * 100 : 0;

    // Group by category
    const categories = {};
    items.forEach(item => {
      if (!categories[item.category]) {
        categories[item.category] = { compliant: 0, nonCompliant: 0, total: 0 };
      }
      categories[item.category].total++;
      if (item.compliant) {
        categories[item.category].compliant++;
      } else {
        categories[item.category].nonCompliant++;
      }
    });

    const categoryData = Object.entries(categories).map(([name, data]) => ({
      name,
      compliant: data.compliant,
      nonCompliant: data.nonCompliant,
      score: (data.compliant / data.total) * 100
    }));

    return {
      overallScore,
      compliantItems: compliant,
      nonCompliantItems: nonCompliant,
      totalItems: items.length,
      categories: categoryData
    };
  } catch (error) {
    logger.error('Get compliance report error:', error);
    throw error;
  }
};

const getExceptionReport = async (filters = {}) => {
  try {
    const where = {
      severity: { [Op.in]: ['error', 'critical'] },
      resolved: false
    };

    if (filters.startDate && filters.endDate) {
      where.timestamp = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    return await SystemLog.findAll({
      where,
      order: [['timestamp', 'DESC']],
      limit: filters.limit || 100
    });
  } catch (error) {
    logger.error('Get exception report error:', error);
    throw error;
  }
};

const getReconciliationReport = async (startDate, endDate) => {
  try {
    // This would typically compare different data sources
    // Simplified version
    const trails = await AuditTrail.count({
      where: {
        timestamp: {
          [Op.between]: [startDate, endDate]
        }
      }
    });

    return {
      totalRecords: trails,
      matched: trails * 0.95, // Mock data
      unmatched: trails * 0.05,
      matchRate: 95
    };
  } catch (error) {
    logger.error('Get reconciliation report error:', error);
    throw error;
  }
};

const getAnomalyDetection = async (filters = {}) => {
  try {
    // Anomaly detection logic would go here
    // This is a simplified version
    const where = {};
    if (filters.startDate && filters.endDate) {
      where.timestamp = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    // Find unusual patterns (simplified)
    const trails = await AuditTrail.findAll({
      where,
      order: [['timestamp', 'DESC']],
      limit: filters.limit || 100
    });

    // Mock anomaly detection
    return trails.map(trail => ({
      ...trail.toJSON(),
      anomalyType: 'unusual_activity',
      severity: 'medium',
      status: 'pending'
    }));
  } catch (error) {
    logger.error('Get anomaly detection error:', error);
    throw error;
  }
};

module.exports = {
  getComplianceReport,
  getExceptionReport,
  getReconciliationReport,
  getAnomalyDetection
};
