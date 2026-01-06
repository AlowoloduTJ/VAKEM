const { Client, ClientTransaction, ClientInvoice, ClientPayment } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createClient = async (clientData, userId) => {
  try {
    return await Client.create({
      ...clientData,
      createdBy: userId
    });
  } catch (error) {
    logger.error('Create client error:', error);
    throw error;
  }
};

const createInvoice = async (clientId, invoiceData, userId) => {
  try {
    const invoice = await ClientInvoice.create({
      ...invoiceData,
      clientId,
      createdBy: userId,
      balance: invoiceData.totalAmount
    });

    // Create transaction
    await ClientTransaction.create({
      clientId,
      transactionType: 'invoice',
      referenceNumber: invoice.invoiceNumber,
      amount: invoice.totalAmount,
      transactionDate: invoice.invoiceDate,
      dueDate: invoice.dueDate,
      description: invoice.notes,
      status: 'pending',
      balance: invoice.balance,
      relatedInvoiceId: invoice.id,
      createdBy: userId
    });

    return invoice;
  } catch (error) {
    logger.error('Create invoice error:', error);
    throw error;
  }
};

const createPayment = async (clientId, paymentData, userId) => {
  try {
    const payment = await ClientPayment.create({
      ...paymentData,
      clientId,
      receivedBy: userId
    });

    // Update invoice if linked
    if (payment.invoiceId) {
      const invoice = await ClientInvoice.findByPk(payment.invoiceId);
      if (invoice) {
        const newPaidAmount = parseFloat(invoice.paidAmount) + parseFloat(payment.amount);
        const newBalance = parseFloat(invoice.totalAmount) - newPaidAmount;
        
        await invoice.update({
          paidAmount: newPaidAmount,
          balance: newBalance,
          status: newBalance <= 0 ? 'paid' : newPaidAmount > 0 ? 'partial' : invoice.status
        });
      }
    }

    // Create transaction
    await ClientTransaction.create({
      clientId,
      transactionType: 'payment',
      referenceNumber: payment.paymentNumber,
      amount: -payment.amount, // Negative for payment
      transactionDate: payment.paymentDate,
      description: payment.notes,
      status: 'completed',
      relatedPaymentId: payment.id,
      createdBy: userId
    });

    return payment;
  } catch (error) {
    logger.error('Create payment error:', error);
    throw error;
  }
};

const getClientBalance = async (clientId) => {
  try {
    const transactions = await ClientTransaction.findAll({
      where: { clientId },
      order: [['transactionDate', 'DESC']]
    });

    const balance = transactions.reduce((sum, txn) => {
      return sum + parseFloat(txn.amount);
    }, 0);

    return balance;
  } catch (error) {
    logger.error('Get client balance error:', error);
    throw error;
  }
};

module.exports = {
  createClient,
  createInvoice,
  createPayment,
  getClientBalance
};
