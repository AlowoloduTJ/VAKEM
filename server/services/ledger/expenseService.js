const { Expense, ExpenseCategory, RecurringExpense } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createExpense = async (expenseData, userId) => {
  try {
    return await Expense.create({
      ...expenseData,
      createdBy: userId
    });
  } catch (error) {
    logger.error('Create expense error:', error);
    throw error;
  }
};

const approveExpense = async (expenseId, userId) => {
  try {
    const expense = await Expense.findByPk(expenseId);

    if (!expense) {
      throw new Error('Expense not found');
    }

    await expense.update({
      status: 'approved',
      approvedBy: userId,
      approvalDate: new Date()
    });

    return expense;
  } catch (error) {
    logger.error('Approve expense error:', error);
    throw error;
  }
};

const createExpenseCategory = async (categoryData) => {
  try {
    return await ExpenseCategory.create(categoryData);
  } catch (error) {
    logger.error('Create expense category error:', error);
    throw error;
  }
};

const createRecurringExpense = async (expenseData, userId) => {
  try {
    return await RecurringExpense.create({
      ...expenseData,
      createdBy: userId
    });
  } catch (error) {
    logger.error('Create recurring expense error:', error);
    throw error;
  }
};

const processRecurringExpenses = async () => {
  try {
    const today = new Date();
    const recurringExpenses = await RecurringExpense.findAll({
      where: {
        isActive: true,
        nextDueDate: {
          [Op.lte]: today
        }
      }
    });

    const createdExpenses = [];

    for (const recurring of recurringExpenses) {
      // Create expense from recurring
      const expense = await Expense.create({
        expenseNumber: `REC-${Date.now()}-${recurring.id}`,
        categoryId: recurring.categoryId,
        amount: recurring.amount,
        currency: recurring.currency,
        expenseDate: recurring.nextDueDate,
        description: recurring.description,
        vendor: recurring.vendor,
        paymentMethod: recurring.paymentMethod,
        status: 'pending',
        createdBy: recurring.createdBy
      });

      createdExpenses.push(expense);

      // Calculate next due date
      let nextDate = new Date(recurring.nextDueDate);
      switch (recurring.frequency) {
        case 'daily':
          nextDate.setDate(nextDate.getDate() + 1);
          break;
        case 'weekly':
          nextDate.setDate(nextDate.getDate() + 7);
          break;
        case 'monthly':
          nextDate.setMonth(nextDate.getMonth() + 1);
          break;
        case 'quarterly':
          nextDate.setMonth(nextDate.getMonth() + 3);
          break;
        case 'yearly':
          nextDate.setFullYear(nextDate.getFullYear() + 1);
          break;
      }

      // Check if end date reached
      if (recurring.endDate && nextDate > recurring.endDate) {
        await recurring.update({ isActive: false });
      } else {
        await recurring.update({ nextDueDate: nextDate });
      }
    }

    return createdExpenses;
  } catch (error) {
    logger.error('Process recurring expenses error:', error);
    throw error;
  }
};

module.exports = {
  createExpense,
  approveExpense,
  createExpenseCategory,
  createRecurringExpense,
  processRecurringExpenses
};
