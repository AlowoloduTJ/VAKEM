const { Payroll, Employee, SalaryStructure } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const processPayroll = async (payrollData, employees, userId) => {
  try {
    const payrolls = [];

    for (const employeeId of employees) {
      const employee = await Employee.findByPk(employeeId, {
        include: [{ model: SalaryStructure, as: 'salaryStructure' }]
      });

      if (!employee || !employee.salaryStructure) {
        continue;
      }

      const salary = employee.salaryStructure;
      const grossSalary = parseFloat(salary.basicSalary) + 
                         parseFloat(salary.allowances || 0) - 
                         parseFloat(salary.deductions || 0);

      // Calculate tax (simplified)
      const tax = grossSalary * 0.1; // 10% tax
      const netSalary = grossSalary - tax;

      const payroll = await Payroll.create({
        employeeId,
        payPeriod: payrollData.payPeriod,
        payDate: payrollData.payDate,
        grossSalary,
        tax,
        deductions: salary.deductions || 0,
        netSalary,
        status: 'pending',
        processedBy: userId
      });

      payrolls.push(payroll);
    }

    return payrolls;
  } catch (error) {
    logger.error('Process payroll error:', error);
    throw error;
  }
};

const approvePayroll = async (payrollId, userId) => {
  try {
    const payroll = await Payroll.findByPk(payrollId);

    if (!payroll) {
      throw new Error('Payroll not found');
    }

    await payroll.update({
      status: 'approved',
      approvedBy: userId,
      approvalDate: new Date()
    });

    return payroll;
  } catch (error) {
    logger.error('Approve payroll error:', error);
    throw error;
  }
};

const getPayrollHistory = async (filters = {}) => {
  try {
    const where = {};
    if (filters.employeeId) where.employeeId = filters.employeeId;
    if (filters.payPeriod) where.payPeriod = filters.payPeriod;
    if (filters.status) where.status = filters.status;

    return await Payroll.findAll({
      where,
      include: [{ model: Employee, as: 'employee' }],
      order: [['payDate', 'DESC']]
    });
  } catch (error) {
    logger.error('Get payroll history error:', error);
    throw error;
  }
};

module.exports = {
  processPayroll,
  approvePayroll,
  getPayrollHistory
};
