const { Reimbursement, ReimbursementItem, Retirement } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createReimbursement = async (reimbursementData, items, userId) => {
  try {
    const reimbursement = await Reimbursement.create({
      ...reimbursementData,
      requestedBy: userId,
      status: 'pending'
    });

    for (const item of items) {
      await ReimbursementItem.create({
        ...item,
        reimbursementId: reimbursement.id
      });
    }

    return await Reimbursement.findByPk(reimbursement.id, {
      include: [{ model: ReimbursementItem, as: 'items' }]
    });
  } catch (error) {
    logger.error('Create reimbursement error:', error);
    throw error;
  }
};

const approveReimbursement = async (reimbursementId, userId) => {
  try {
    const reimbursement = await Reimbursement.findByPk(reimbursementId);

    if (!reimbursement) {
      throw new Error('Reimbursement not found');
    }

    await reimbursement.update({
      status: 'approved',
      approvedBy: userId,
      approvalDate: new Date()
    });

    return reimbursement;
  } catch (error) {
    logger.error('Approve reimbursement error:', error);
    throw error;
  }
};

const createRetirement = async (reimbursementId, retirementData, userId) => {
  try {
    const retirement = await Retirement.create({
      ...retirementData,
      reimbursementId,
      submittedBy: userId,
      status: 'pending'
    });

    return retirement;
  } catch (error) {
    logger.error('Create retirement error:', error);
    throw error;
  }
};

const approveRetirement = async (retirementId, userId) => {
  try {
    const retirement = await Retirement.findByPk(retirementId);

    if (!retirement) {
      throw new Error('Retirement not found');
    }

    await retirement.update({
      status: 'approved',
      approvedBy: userId,
      approvalDate: new Date()
    });

    // Update reimbursement status
    const reimbursement = await Reimbursement.findByPk(retirement.reimbursementId);
    if (reimbursement) {
      await reimbursement.update({ status: 'retired' });
    }

    return retirement;
  } catch (error) {
    logger.error('Approve retirement error:', error);
    throw error;
  }
};

module.exports = {
  createReimbursement,
  approveReimbursement,
  createRetirement,
  approveRetirement
};
