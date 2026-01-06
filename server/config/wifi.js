require('dotenv').config();

module.exports = {
  allowedIPs: process.env.ALLOWED_IPS ? process.env.ALLOWED_IPS.split(',') : [],
  trustProxy: process.env.TRUST_PROXY === 'true',
  networkValidation: process.env.NETWORK_VALIDATION === 'true'
};
