const { sequelize } = require('../config/database');
const logger = require('../utils/logger');

const generateWarehouseReport = async (startDate, endDate) => {
  try {
    const query = `
      SELECT 
        i.name,
        i.code,
        i.quantity,
        i.unit_price,
        (i.quantity * i.unit_price) as total_value,
        i.status
      FROM inventory i
      WHERE i.created_at BETWEEN :startDate AND :endDate
      ORDER BY i.name
    `;

    const results = await sequelize.query(query, {
      replacements: { startDate, endDate },
      type: sequelize.QueryTypes.SELECT
    });

    return results;
  } catch (error) {
    logger.error('Warehouse report generation error:', error);
    throw error;
  }
};

const generateProductionReport = async (startDate, endDate) => {
  try {
    const query = `
      SELECT 
        po.order_number,
        po.product_name,
        po.quantity,
        po.status,
        po.planned_start_date,
        po.planned_end_date,
        po.actual_end_date
      FROM production_orders po
      WHERE po.created_at BETWEEN :startDate AND :endDate
      ORDER BY po.created_at DESC
    `;

    const results = await sequelize.query(query, {
      replacements: { startDate, endDate },
      type: sequelize.QueryTypes.SELECT
    });

    return results;
  } catch (error) {
    logger.error('Production report generation error:', error);
    throw error;
  }
};

module.exports = {
  generateWarehouseReport,
  generateProductionReport
};
