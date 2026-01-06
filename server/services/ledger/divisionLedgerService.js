const { Division, DivisionBudget, DivisionTransaction } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createDivision = async (divisionData) => {
  try {
    return await Division.create(divisionData);
  } catch (error) {
    logger.error('Create division error:', error);
    throw error;
  }
};

const createBudget = async (divisionId, budgetData, userId) => {
  try {
    const budget = await DivisionBudget.create({
      ...budgetData,
      divisionId,
      remainingAmount: budgetData.allocatedAmount,
      approvedBy: userId,
      approvalDate: new Date()
    });

    return budget;
  } catch (error) {
    logger.error('Create budget error:', error);
    throw error;
  }
};

const createTransaction = async (divisionId, transactionData, userId) => {
  try {
    const transaction = await DivisionTransaction.create({
      ...transactionData,
      divisionId,
      createdBy: userId
    });

    // Update budget if expense
    if (transaction.transactionType === 'expense' && transaction.budgetCategory) {
      const budget = await DivisionBudget.findOne({
        where: {
          divisionId,
          budgetCategory: transaction.budgetCategory,
          fiscalYear: new Date().getFullYear().toString()
        }
      });

      if (budget) {
        const newSpent = parseFloat(budget.spentAmount) + parseFloat(transaction.amount);
        const newRemaining = parseFloat(budget.allocatedAmount) - newSpent;
        
        await budget.update({
          spentAmount: newSpent,
          remainingAmount: newRemaining
        });
      }
    }

    return transaction;
  } catch (error) {
    logger.error('Create division transaction error:', error);
    throw error;
  }
};

const getDivisionBudgetStatus = async (divisionId, fiscalYear) => {
  try {
    const budgets = await DivisionBudget.findAll({
      where: {
        divisionId,
        fiscalYear: fiscalYear || new Date().getFullYear().toString()
      }
    });

    return budgets;
  } catch (error) {
    logger.error('Get division budget status error:', error);
    throw error;
  }
};

module.exports = {
  createDivision,
  createBudget,
  createTransaction,
  getDivisionBudgetStatus
};
