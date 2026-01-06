const nodemailer = require('nodemailer');
const emailConfig = require('../config/email');
const logger = require('../utils/logger');

const transporter = nodemailer.createTransport({
  host: emailConfig.host,
  port: emailConfig.port,
  secure: emailConfig.secure,
  auth: emailConfig.auth
});

const sendEmail = async (to, subject, html, text = null) => {
  try {
    const mailOptions = {
      from: emailConfig.from,
      to: Array.isArray(to) ? to.join(', ') : to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '')
    };

    const info = await transporter.sendMail(mailOptions);
    logger.info(`Email sent successfully to ${to}: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    logger.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

const sendMaterialReadyNotification = async (client, materialDetails) => {
  const subject = `Your Raw Materials are Ready - ${materialDetails.name}`;
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #4CAF50; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>VAKEM LOGISTICS LIMITED</h1>
        </div>
        <div class="content">
          <h2>Your Raw Materials are Ready!</h2>
          <p>Dear ${client.name},</p>
          <p>We are pleased to inform you that your raw materials are now ready for collection.</p>
          <div class="details">
            <h3>Material Details:</h3>
            <p><strong>Name:</strong> ${materialDetails.name}</p>
            <p><strong>Quantity:</strong> ${materialDetails.quantity} ${materialDetails.unit}</p>
            <p><strong>Batch Number:</strong> ${materialDetails.batchNumber || 'N/A'}</p>
            <p><strong>Ready Date:</strong> ${new Date(materialDetails.readyDate).toLocaleDateString()}</p>
          </div>
          <p>Please contact us to arrange for collection or delivery.</p>
          <p>Thank you for your business!</p>
        </div>
        <div class="footer">
          <p>VAKEM LOGISTICS LIMITED</p>
          <p>This is an automated notification. Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendEmail(client.email, subject, html);
};

const sendProductReadyNotification = async (customer, productDetails) => {
  const subject = `Your Products are Ready - ${productDetails.name}`;
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2196F3; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #2196F3; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>VAKEM LOGISTICS LIMITED</h1>
        </div>
        <div class="content">
          <h2>Your Products are Ready!</h2>
          <p>Dear ${customer.name},</p>
          <p>We are pleased to inform you that your products are now ready for collection.</p>
          <div class="details">
            <h3>Product Details:</h3>
            <p><strong>Name:</strong> ${productDetails.name}</p>
            <p><strong>Quantity:</strong> ${productDetails.quantity} ${productDetails.unit}</p>
            <p><strong>Order Number:</strong> ${productDetails.orderNumber || 'N/A'}</p>
            <p><strong>Ready Date:</strong> ${new Date(productDetails.readyDate).toLocaleDateString()}</p>
          </div>
          <p>Please contact us to arrange for collection or delivery.</p>
          <p>Thank you for your business!</p>
        </div>
        <div class="footer">
          <p>VAKEM LOGISTICS LIMITED</p>
          <p>This is an automated notification. Please do not reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendEmail(customer.email, subject, html);
};

module.exports = {
  sendEmail,
  sendMaterialReadyNotification,
  sendProductReadyNotification
};
