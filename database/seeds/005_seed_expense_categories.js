const { ExpenseCategory } = require('../../server/models/ledger/expenses/ExpenseCategory');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const categories = [
      {
        name: 'Office Supplies',
        code: 'OFF-SUP',
        description: 'Office supplies and stationery'
      },
      {
        name: 'Utilities',
        code: 'UTIL',
        description: 'Electricity, water, internet, etc.'
      },
      {
        name: 'Transportation',
        code: 'TRANS',
        description: 'Transport and travel expenses'
      },
      {
        name: 'Maintenance',
        code: 'MAINT',
        description: 'Equipment and facility maintenance'
      },
      {
        name: 'Marketing',
        code: 'MKT',
        description: 'Marketing and advertising expenses'
      },
      {
        name: 'Professional Services',
        code: 'PROF-SVC',
        description: 'Legal, consulting, and professional services'
      },
      {
        name: 'Rent',
        code: 'RENT',
        description: 'Office and facility rent'
      },
      {
        name: 'Insurance',
        code: 'INS',
        description: 'Insurance premiums'
      },
      {
        name: 'Training',
        code: 'TRAIN',
        description: 'Employee training and development'
      },
      {
        name: 'Other',
        code: 'OTHER',
        description: 'Other miscellaneous expenses'
      }
    ];

    for (const cat of categories) {
      await ExpenseCategory.findOrCreate({
        where: { code: cat.code },
        defaults: cat
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await ExpenseCategory.destroy({ where: {} });
  }
};
