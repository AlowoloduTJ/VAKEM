const { ComplianceItem } = require('../../models');
const logger = require('../../utils/logger');

const getComplianceChecklist = async () => {
  try {
    return await ComplianceItem.findAll({
      where: { isActive: true },
      order: [['category', 'ASC'], ['description', 'ASC']]
    });
  } catch (error) {
    logger.error('Get compliance checklist error:', error);
    throw error;
  }
};

const updateComplianceItem = async (itemId, updateData) => {
  try {
    const item = await ComplianceItem.findByPk(itemId);

    if (!item) {
      throw new Error('Compliance item not found');
    }

    await item.update({
      ...updateData,
      lastCheckedDate: new Date()
    });

    return item;
  } catch (error) {
    logger.error('Update compliance item error:', error);
    throw error;
  }
};

const getPolicyDocuments = async () => {
  try {
    // This would typically fetch from a documents table or file system
    // Mock data for now
    return [
      {
        id: '1',
        name: 'Data Protection Policy',
        category: 'Security',
        version: '1.0',
        lastUpdated: new Date(),
        documentUrl: '/policies/data-protection.pdf'
      },
      {
        id: '2',
        name: 'Financial Controls Policy',
        category: 'Finance',
        version: '1.0',
        lastUpdated: new Date(),
        documentUrl: '/policies/financial-controls.pdf'
      }
    ];
  } catch (error) {
    logger.error('Get policy documents error:', error);
    throw error;
  }
};

const getComplianceCalendar = async (month, year) => {
  try {
    // This would typically fetch scheduled compliance activities
    // Mock data for now
    return [
      {
        id: '1',
        date: new Date(year, month - 1, 15),
        title: 'Monthly Financial Audit',
        description: 'Review of financial transactions and records',
        type: 'audit'
      },
      {
        id: '2',
        date: new Date(year, month - 1, 28),
        title: 'Compliance Review',
        description: 'Quarterly compliance checklist review',
        type: 'review'
      }
    ];
  } catch (error) {
    logger.error('Get compliance calendar error:', error);
    throw error;
  }
};

module.exports = {
  getComplianceChecklist,
  updateComplianceItem,
  getPolicyDocuments,
  getComplianceCalendar
};
