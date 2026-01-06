const { Customer, CustomerTransaction, CustomerOrder, CustomerPayment } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createCustomer = async (customerData, userId) => {
  try {
    return await Customer.create({
      ...customerData,
      createdBy: userId
    });
  } catch (error) {
    logger.error('Create customer error:', error);
    throw error;
  }
};

const createOrder = async (customerId, orderData, userId) => {
  try {
    const order = await CustomerOrder.create({
      ...orderData,
      customerId,
      createdBy: userId,
      balance: orderData.totalAmount
    });

    // Create transaction
    await CustomerTransaction.create({
      customerId,
      transactionType: 'sale',
      referenceNumber: order.orderNumber,
      amount: order.totalAmount,
      transactionDate: order.orderDate,
      dueDate: order.deliveryDate,
      description: order.notes,
      status: 'pending',
      balance: order.balance,
      relatedOrderId: order.id,
      createdBy: userId
    });

    return order;
  } catch (error) {
    logger.error('Create order error:', error);
    throw error;
  }
};

const createPayment = async (customerId, paymentData, userId) => {
  try {
    const payment = await CustomerPayment.create({
      ...paymentData,
      customerId,
      receivedBy: userId
    });

    // Update order if linked
    if (payment.orderId) {
      const order = await CustomerOrder.findByPk(payment.orderId);
      if (order) {
        const newPaidAmount = parseFloat(order.paidAmount) + parseFloat(payment.amount);
        const newBalance = parseFloat(order.totalAmount) - newPaidAmount;
        
        await order.update({
          paidAmount: newPaidAmount,
          balance: newBalance,
          status: newBalance <= 0 ? 'delivered' : newPaidAmount > 0 ? 'processing' : order.status
        });
      }
    }

    // Create transaction
    await CustomerTransaction.create({
      customerId,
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

const getCustomerBalance = async (customerId) => {
  try {
    const transactions = await CustomerTransaction.findAll({
      where: { customerId },
      order: [['transactionDate', 'DESC']]
    });

    const balance = transactions.reduce((sum, txn) => {
      return sum + parseFloat(txn.amount);
    }, 0);

    return balance;
  } catch (error) {
    logger.error('Get customer balance error:', error);
    throw error;
  }
};

module.exports = {
  createCustomer,
  createOrder,
  createPayment,
  getCustomerBalance
};
