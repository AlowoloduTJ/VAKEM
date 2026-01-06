const { QualityControl, ProductionOrder, FinishedGoods } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createQualityControl = async (qcData, userId) => {
  try {
    const qc = await QualityControl.create({
      ...qcData,
      inspectorId: userId,
      status: 'pending'
    });

    // Calculate pass rate
    if (qc.quantityTested > 0) {
      const passRate = (qc.quantityPassed / qc.quantityTested) * 100;
      await qc.update({ passRate });
    }

    return await QualityControl.findByPk(qc.id, {
      include: [
        { model: ProductionOrder, as: 'productionOrder' },
        { model: FinishedGoods, as: 'finishedGoods' }
      ]
    });
  } catch (error) {
    logger.error('Create quality control error:', error);
    throw error;
  }
};

const updateQualityControlStatus = async (qcId, status, remarks) => {
  try {
    const qc = await QualityControl.findByPk(qcId);

    if (!qc) {
      throw new Error('Quality control record not found');
    }

    await qc.update({
      status,
      remarks: remarks || qc.remarks
    });

    return qc;
  } catch (error) {
    logger.error('Update quality control status error:', error);
    throw error;
  }
};

const getAllQualityControls = async (filters = {}) => {
  try {
    const where = {};
    if (filters.status) where.status = filters.status;
    if (filters.productionOrderId) where.productionOrderId = filters.productionOrderId;
    if (filters.startDate && filters.endDate) {
      where.inspectionDate = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    return await QualityControl.findAll({
      where,
      include: [
        { model: ProductionOrder, as: 'productionOrder' },
        { model: FinishedGoods, as: 'finishedGoods' }
      ],
      order: [['inspectionDate', 'DESC']]
    });
  } catch (error) {
    logger.error('Get all quality controls error:', error);
    throw error;
  }
};

module.exports = {
  createQualityControl,
  updateQualityControlStatus,
  getAllQualityControls
};
