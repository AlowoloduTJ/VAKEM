const moment = require('moment');

const getCurrentDate = () => {
  return moment().format('YYYY-MM-DD');
};

const getCurrentDateTime = () => {
  return moment().format('YYYY-MM-DD HH:mm:ss');
};

const addDays = (date, days) => {
  return moment(date).add(days, 'days').format('YYYY-MM-DD');
};

const subtractDays = (date, days) => {
  return moment(date).subtract(days, 'days').format('YYYY-MM-DD');
};

const getDateRange = (startDate, endDate) => {
  const start = moment(startDate);
  const end = moment(endDate);
  const days = [];
  
  while (start.isSameOrBefore(end)) {
    days.push(start.format('YYYY-MM-DD'));
    start.add(1, 'day');
  }
  
  return days;
};

const isWeekend = (date) => {
  const day = moment(date).day();
  return day === 0 || day === 6;
};

const getBusinessDays = (startDate, endDate) => {
  const start = moment(startDate);
  const end = moment(endDate);
  let businessDays = 0;
  
  while (start.isSameOrBefore(end)) {
    if (!isWeekend(start)) {
      businessDays++;
    }
    start.add(1, 'day');
  }
  
  return businessDays;
};

module.exports = {
  getCurrentDate,
  getCurrentDateTime,
  addDays,
  subtractDays,
  getDateRange,
  isWeekend,
  getBusinessDays
};
