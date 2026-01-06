const { Account, JournalEntry, Transaction } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createAccount = async (accountData) => {
  try {
    return await Account.create(accountData);
  } catch (error) {
    logger.error('Create account error:', error);
    throw error;
  }
};

const createJournalEntry = async (entryData, transactions, userId) => {
  try {
    // Validate double-entry
    const totalDebit = transactions.reduce((sum, t) => sum + parseFloat(t.debit || 0), 0);
    const totalCredit = transactions.reduce((sum, t) => sum + parseFloat(t.credit || 0), 0);

    if (Math.abs(totalDebit - totalCredit) > 0.01) {
      throw new Error('Debit and credit must be equal');
    }

    const entry = await JournalEntry.create({
      ...entryData,
      totalDebit,
      totalCredit,
      createdBy: userId
    });

    // Create transactions
    for (const txn of transactions) {
      const account = await Account.findByPk(txn.accountId);
      if (!account) {
        throw new Error(`Account ${txn.accountId} not found`);
      }

      const balance = parseFloat(account.currentBalance) + parseFloat(txn.debit || 0) - parseFloat(txn.credit || 0);

      await Transaction.create({
        ...txn,
        journalEntryId: entry.id,
        balance,
        createdBy: userId
      });

      // Update account balance
      await account.update({ currentBalance: balance });
    }

    return entry;
  } catch (error) {
    logger.error('Create journal entry error:', error);
    throw error;
  }
};

const postJournalEntry = async (entryId, userId) => {
  try {
    const entry = await JournalEntry.findByPk(entryId);

    if (!entry) {
      throw new Error('Journal entry not found');
    }

    if (entry.status !== 'draft') {
      throw new Error('Entry already posted');
    }

    await entry.update({
      status: 'posted',
      postedBy: userId,
      postedDate: new Date()
    });

    return entry;
  } catch (error) {
    logger.error('Post journal entry error:', error);
    throw error;
  }
};

const getTrialBalance = async (startDate, endDate) => {
  try {
    const accounts = await Account.findAll({
      where: { isActive: true },
      include: [{
        model: Transaction,
        as: 'transactions',
        where: {
          transactionDate: {
            [Op.between]: [startDate, endDate]
          }
        },
        required: false
      }]
    });

    const trialBalance = accounts.map(account => {
      const debit = account.transactions.reduce((sum, t) => sum + parseFloat(t.debit || 0), 0);
      const credit = account.transactions.reduce((sum, t) => sum + parseFloat(t.credit || 0), 0);

      return {
        accountCode: account.accountCode,
        accountName: account.accountName,
        accountType: account.accountType,
        debit,
        credit,
        balance: debit - credit
      };
    });

    return trialBalance;
  } catch (error) {
    logger.error('Get trial balance error:', error);
    throw error;
  }
};

module.exports = {
  createAccount,
  createJournalEntry,
  postJournalEntry,
  getTrialBalance
};
