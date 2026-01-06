const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');

const generateUUID = () => {
  return uuidv4();
};

const generateShortId = (length = 8) => {
  return crypto.randomBytes(length).toString('hex').substring(0, length * 2);
};

const generateCode = (prefix = '', length = 6) => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomBytes(Math.ceil(length / 2)).toString('hex').toUpperCase();
  return `${prefix}${timestamp}${random.substring(0, length)}`;
};

module.exports = {
  generateUUID,
  generateShortId,
  generateCode
};
