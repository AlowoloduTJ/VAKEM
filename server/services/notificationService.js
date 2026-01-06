const { sendEmail, sendMaterialReadyNotification, sendProductReadyNotification } = require('./emailService');
const { sendSMS } = require('./smsService');
const logger = require('../utils/logger');

const notifyMaterialReady = async (client, materialDetails) => {
  try {
    const results = {
      email: null,
      sms: null
    };

    if (client.email) {
      results.email = await sendMaterialReadyNotification(client, materialDetails);
    }

    if (client.phone) {
      const smsMessage = `Dear ${client.name}, your raw materials (${materialDetails.name}, Qty: ${materialDetails.quantity}) are ready for collection. VAKEM LOGISTICS`;
      results.sms = await sendSMS(client.phone, smsMessage);
    }

    logger.info(`Material ready notification sent to client ${client.id}`, results);
    return results;
  } catch (error) {
    logger.error('Failed to send material ready notification:', error);
    throw error;
  }
};

const notifyProductReady = async (customer, productDetails) => {
  try {
    const results = {
      email: null,
      sms: null
    };

    if (customer.email) {
      results.email = await sendProductReadyNotification(customer, productDetails);
    }

    if (customer.phone) {
      const smsMessage = `Dear ${customer.name}, your products (${productDetails.name}, Qty: ${productDetails.quantity}) are ready for collection. VAKEM LOGISTICS`;
      results.sms = await sendSMS(customer.phone, smsMessage);
    }

    logger.info(`Product ready notification sent to customer ${customer.id}`, results);
    return results;
  } catch (error) {
    logger.error('Failed to send product ready notification:', error);
    throw error;
  }
};

module.exports = {
  notifyMaterialReady,
  notifyProductReady
};
