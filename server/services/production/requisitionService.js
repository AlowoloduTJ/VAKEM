const { MaterialRequisition, MaterialRequisitionItem, Inventory, ProductionOrder } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { updateInventoryQuantity } = require('../warehouse/inventoryService');

const createMaterialRequisition = async (requisitionData, items, userId) => {
  try {
    const requisition = await MaterialRequisition.create({
      ...requisitionData,
      requestedBy: userId,
      status: 'pending'
    });

    for (const item of items) {
      await MaterialRequisitionItem.create({
        ...item,
        materialRequisitionId: requisition.id
      });
    }

    return await MaterialRequisition.findByPk(requisition.id, {
      include: [
        { model: ProductionOrder, as: 'productionOrder' },
        { model: MaterialRequisitionItem, as: 'items', include: [{ model: Inventory, as: 'inventory' }] }
      ]
    });
  } catch (error) {
    logger.error('Create material requisition error:', error);
    throw error;
  }
};

const approveMaterialRequisition = async (requisitionId, userId) => {
  try {
    const requisition = await MaterialRequisition.findByPk(requisitionId, {
      include: [{ model: MaterialRequisitionItem, as: 'items' }]
    });

    if (!requisition) {
      throw new Error('Material requisition not found');
    }

    if (requisition.status !== 'pending') {
      throw new Error('Requisition already processed');
    }

    // Deduct inventory for each item
    for (const item of requisition.items) {
      await updateInventoryQuantity(
        item.inventoryId,
        -parseFloat(item.quantity),
        'requisition',
        'material_requisition',
        requisitionId,
        userId,
        `Material requisition: ${requisition.requisitionNumber}`
      );
    }

    await requisition.update({
      status: 'approved',
      approvedBy: userId,
      approvalDate: new Date()
    });

    return requisition;
  } catch (error) {
    logger.error('Approve material requisition error:', error);
    throw error;
  }
};

const rejectMaterialRequisition = async (requisitionId, userId, reason) => {
  try {
    const requisition = await MaterialRequisition.findByPk(requisitionId);

    if (!requisition) {
      throw new Error('Material requisition not found');
    }

    await requisition.update({
      status: 'rejected',
      approvedBy: userId,
      approvalDate: new Date(),
      rejectionReason: reason
    });

    return requisition;
  } catch (error) {
    logger.error('Reject material requisition error:', error);
    throw error;
  }
};

const getAllMaterialRequisitions = async (filters = {}) => {
  try {
    const where = {};
    if (filters.status) where.status = filters.status;
    if (filters.productionOrderId) where.productionOrderId = filters.productionOrderId;
    if (filters.startDate && filters.endDate) {
      where.createdAt = {
        [Op.between]: [filters.startDate, filters.endDate]
      };
    }

    return await MaterialRequisition.findAll({
      where,
      include: [
        { model: ProductionOrder, as: 'productionOrder' },
        { model: MaterialRequisitionItem, as: 'items' }
      ],
      order: [['createdAt', 'DESC']]
    });
  } catch (error) {
    logger.error('Get all material requisitions error:', error);
    throw error;
  }
};

module.exports = {
  createMaterialRequisition,
  approveMaterialRequisition,
  rejectMaterialRequisition,
  getAllMaterialRequisitions
};
