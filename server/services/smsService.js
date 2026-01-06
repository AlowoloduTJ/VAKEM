require('dotenv').config();
const twilio = require('twilio');
const logger = require('../utils/logger');

let twilioClient = null;

if (process.env.SMS_PROVIDER === 'twilio' && process.env.SMS_ACCOUNT_SID && process.env.SMS_AUTH_TOKEN) {
  twilioClient = twilio(process.env.SMS_ACCOUNT_SID, process.env.SMS_AUTH_TOKEN);
}

const sendSMS = async (to, message) => {
  try {
    if (!twilioClient) {
      logger.warn('SMS service not configured. Skipping SMS send.');
      return { success: false, error: 'SMS service not configured' };
    }

    const result = await twilioClient.messages.create({
      body: message,
      from: process.env.SMS_FROM_NUMBER,
      to: to
    });

    logger.info(`SMS sent successfully to ${to}: ${result.sid}`);
    return { success: true, messageId: result.sid };
  } catch (error) {
    logger.error('SMS sending failed:', error);
    return { success: false, error: error.message };
  }
};

const sendBulkSMS = async (recipients, message) => {
  const results = [];
  
  for (const recipient of recipients) {
    const result = await sendSMS(recipient, message);
    results.push({ recipient, ...result });
  }
  
  return results;
};

module.exports = {
  sendSMS,
  sendBulkSMS
};
