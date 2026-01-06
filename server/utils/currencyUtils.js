const formatCurrency = (amount, currency = 'NGN', locale = 'en-NG') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency
  }).format(amount);
};

const parseCurrency = (value) => {
  if (typeof value === 'number') return value;
  const cleaned = value.toString().replace(/[^\d.-]/g, '');
  return parseFloat(cleaned) || 0;
};

const calculatePercentage = (part, total) => {
  if (total === 0) return 0;
  return ((part / total) * 100).toFixed(2);
};

const calculateVAT = (amount, vatRate = 0.075) => {
  return amount * vatRate;
};

const calculateTotalWithVAT = (amount, vatRate = 0.075) => {
  return amount + calculateVAT(amount, vatRate);
};

module.exports = {
  formatCurrency,
  parseCurrency,
  calculatePercentage,
  calculateVAT,
  calculateTotalWithVAT
};
