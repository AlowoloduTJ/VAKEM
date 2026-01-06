const { ProductionOrder, WorkInProgress, ProductionSchedule, FinishedGoods } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createProductionOrder = async (orderData, userId) => {
  try {
    const order = await ProductionOrder.create({
      ...orderData,
      createdBy: userId,
      status: 'pending'
    });

    return order;
  } catch (error) {
    logger.error('Create production order error:', error);
    throw error;
  }
};

const startProduction = async (orderId, userId) => {
  try {
    const order = await ProductionOrder.findByPk(orderId);

    if (!order) {
      throw new Error('Production order not found');
    }

    if (order.status !== 'approved') {
      throw new Error('Order must be approved before starting');
    }

    await order.update({
      status: 'in_progress',
      actualStartDate: new Date()
    });

    // Create WIP record
    await WorkInProgress.create({
      productionOrderId: orderId,
      stage: 'initial',
      quantity: order.quantity,
      unit: order.unit,
      startDate: new Date(),
      status: 'in_progress',
      createdBy: userId
    });

    return order;
  } catch (error) {
    logger.error('Start production error:', error);
    throw error;
  }
};

const completeProduction = async (orderId, finishedGoodsData, userId) => {
  try {
    const order = await ProductionOrder.findByPk(orderId);

    if (!order) {
      throw new Error('Production order not found');
    }

    if (order.status !== 'in_progress') {
      throw new Error('Order must be in progress');
    }

    await order.update({
      status: 'completed',
      actualCompletionDate: new Date()
    });

    // Update WIP
    const wip = await WorkInProgress.findOne({
      where: { productionOrderId: orderId, status: 'in_progress' }
    });

    if (wip) {
      await wip.update({
        status: 'completed',
        actualCompletionDate: new Date()
      });
    }

    // Create finished goods record
    const finishedGoods = await FinishedGoods.create({
      ...finishedGoodsData,
      productionOrderId: orderId,
      createdBy: userId
    });

    return { order, finishedGoods };
  } catch (error) {
    logger.error('Complete production error:', error);
    throw error;
  }
};

const getWorkInProgress = async (filters = {}) => {
  try {
    const where = { status: 'in_progress' };
    if (filters.productionOrderId) where.productionOrderId = filters.productionOrderId;

    return await WorkInProgress.findAll({
      where,
      include: [{ model: ProductionOrder, as: 'productionOrder' }],
      order: [['startDate', 'DESC']]
    });
  } catch (error) {
    logger.error('Get work in progress error:', error);
    throw error;
  }
};

const createProductionSchedule = async (scheduleData) => {
  try {
    return await ProductionSchedule.create(scheduleData);
  } catch (error) {
    logger.error('Create production schedule error:', error);
    throw error;
  }
};

const getProductionSchedules = async (filters = {}) => {
  try {
    const where = {};
    if (filters.startDate && filters.endDate) {
      where.scheduledDate = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }
    if (filters.status) where.status = filters.status;

    return await ProductionSchedule.findAll({
      where,
      include: [{ model: ProductionOrder, as: 'productionOrder' }],
      order: [['scheduledDate', 'ASC'], ['scheduledStartTime', 'ASC']]
    });
  } catch (error) {
    logger.error('Get production schedules error:', error);
    throw error;
  }
};

module.exports = {
  createProductionOrder,
  startProduction,
  completeProduction,
  getWorkInProgress,
  createProductionSchedule,
  getProductionSchedules
};
