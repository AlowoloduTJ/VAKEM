const validator = require('validator');

const validateEmail = (email) => {
  return validator.isEmail(email);
};

const validatePhone = (phone) => {
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
  return phoneRegex.test(phone);
};

const validateRequired = (value) => {
  return value !== null && value !== undefined && value !== '';
};

const validateNumber = (value, min = null, max = null) => {
  const num = Number(value);
  if (isNaN(num)) return false;
  if (min !== null && num < min) return false;
  if (max !== null && num > max) return false;
  return true;
};

const validateDate = (date) => {
  return validator.isISO8601(date) || validator.isDate(date);
};

const validateFileType = (filename, allowedTypes) => {
  const ext = filename.split('.').pop().toLowerCase();
  return allowedTypes.includes(ext);
};

module.exports = {
  validateEmail,
  validatePhone,
  validateRequired,
  validateNumber,
  validateDate,
  validateFileType
};
