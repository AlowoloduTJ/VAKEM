const { Payroll, Employee, SalaryStructure, Attendance } = require('../../models');
const { User } = require('../../models/auth/User');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const moment = require('moment');

const getAllPayrolls = async (req, res) => {
  try {
    const { page = 1, limit = 10, employeeId, payPeriod, status, startDate, endDate } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (payPeriod) where.payPeriod = payPeriod;
    if (status) where.status = status;
    if (startDate || endDate) {
      where.payDate = {};
      if (startDate) where.payDate[Op.gte] = startDate;
      if (endDate) where.payDate[Op.lte] = endDate;
    }

    const { count, rows } = await Payroll.findAndCountAll({
      where,
      include: [
        { model: Employee, as: 'employee', attributes: ['id', 'employeeNumber', 'firstName', 'lastName'] },
        { model: User, as: 'processor', attributes: ['id', 'firstName', 'lastName', 'email'], required: false }
      ],
      limit: queryLimit,
      offset,
      order: [['payDate', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Payrolls retrieved successfully'));
  } catch (error) {
    logger.error('Get payrolls error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getPayrollById = async (req, res) => {
  try {
    const { id } = req.params;
    const payroll = await Payroll.findByPk(id, {
      include: [
        { model: Employee, as: 'employee' },
        { model: User, as: 'processor', attributes: ['id', 'firstName', 'lastName', 'email'], required: false }
      ]
    });

    if (!payroll) {
      return res.status(404).json(formatResponse(null, 'Payroll record not found', 404));
    }

    res.json(formatResponse(payroll, 'Payroll retrieved successfully'));
  } catch (error) {
    logger.error('Get payroll by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const processPayroll = async (req, res) => {
  try {
    const { employeeId, payPeriod, payDate, notes } = req.body;

    // Check if payroll already exists for this period
    const existing = await Payroll.findOne({
      where: { employeeId, payPeriod }
    });

    if (existing) {
      return res.status(400).json(formatResponse(null, 'Payroll already processed for this period', 400));
    }

    // Get employee and salary structure
    const employee = await Employee.findByPk(employeeId);
    if (!employee) {
      return res.status(404).json(formatResponse(null, 'Employee not found', 404));
    }

    const salaryStructure = await SalaryStructure.findOne({
      where: { employeeId, status: 'active' }
    });

    if (!salaryStructure) {
      return res.status(400).json(formatResponse(null, 'No active salary structure found for employee', 400));
    }

    // Get attendance for the pay period
    const periodDates = payPeriod.split('-');
    const startDate = `${periodDates[0]}-${periodDates[1]}-01`;
    const endDate = moment(startDate).endOf('month').format('YYYY-MM-DD');

    const attendances = await Attendance.findAll({
      where: {
        employeeId,
        date: {
          [Op.between]: [startDate, endDate]
        }
      }
    });

    // Calculate totals
    const totalHours = attendances.reduce((sum, a) => sum + parseFloat(a.hoursWorked || 0), 0);
    const totalOvertime = attendances.reduce((sum, a) => sum + parseFloat(a.overtimeHours || 0), 0);
    const presentDays = attendances.filter(a => a.status === 'present' || a.status === 'late').length;
    const totalDays = moment(endDate).diff(moment(startDate), 'days') + 1;

    // Calculate salary components
    const basicSalary = parseFloat(salaryStructure.basicSalary);
    const dailyRate = basicSalary / totalDays;
    const actualBasicSalary = dailyRate * presentDays;

    const allowances = parseFloat(salaryStructure.housingAllowance) +
                     parseFloat(salaryStructure.transportAllowance) +
                     parseFloat(salaryStructure.medicalAllowance) +
                     parseFloat(salaryStructure.otherAllowances);

    // Overtime calculation (assuming overtime rate is 1.5x hourly rate)
    const hourlyRate = basicSalary / (totalDays * 8);
    const overtime = totalOvertime * hourlyRate * 1.5;

    const bonuses = 0; // Can be customized
    const deductions = 0; // Can be customized

    // Tax calculation
    const grossSalary = actualBasicSalary + allowances + overtime + bonuses;
    const taxRate = parseFloat(salaryStructure.taxRate) / 100;
    const tax = grossSalary * taxRate;

    const netSalary = grossSalary - deductions - tax;

    const payroll = await Payroll.create({
      employeeId,
      payPeriod,
      payDate: payDate || new Date(),
      basicSalary: actualBasicSalary.toFixed(2),
      allowances: allowances.toFixed(2),
      deductions: deductions.toFixed(2),
      overtime: overtime.toFixed(2),
      bonuses: bonuses.toFixed(2),
      tax: tax.toFixed(2),
      netSalary: netSalary.toFixed(2),
      status: 'processed',
      processedBy: req.user.id,
      processedAt: new Date(),
      notes
    });

    const createdPayroll = await Payroll.findByPk(payroll.id, {
      include: [
        { model: Employee, as: 'employee' },
        { model: User, as: 'processor', attributes: ['id', 'firstName', 'lastName', 'email'] }
      ]
    });

    res.status(201).json(formatResponse(createdPayroll, 'Payroll processed successfully'));
  } catch (error) {
    logger.error('Process payroll error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updatePayroll = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      basicSalary,
      allowances,
      deductions,
      overtime,
      bonuses,
      tax,
      netSalary,
      status,
      notes
    } = req.body;

    const payroll = await Payroll.findByPk(id);
    if (!payroll) {
      return res.status(404).json(formatResponse(null, 'Payroll record not found', 404));
    }

    if (payroll.status === 'paid') {
      return res.status(400).json(formatResponse(null, 'Cannot update paid payroll', 400));
    }

    // Recalculate net salary if components changed
    let finalNetSalary = netSalary;
    if (basicSalary !== undefined || allowances !== undefined || deductions !== undefined || 
        overtime !== undefined || bonuses !== undefined || tax !== undefined) {
      const gross = (basicSalary || payroll.basicSalary) +
                   (allowances || payroll.allowances) +
                   (overtime || payroll.overtime) +
                   (bonuses || payroll.bonuses);
      finalNetSalary = gross - (deductions || payroll.deductions) - (tax || payroll.tax);
    }

    await payroll.update({
      basicSalary: basicSalary !== undefined ? basicSalary : payroll.basicSalary,
      allowances: allowances !== undefined ? allowances : payroll.allowances,
      deductions: deductions !== undefined ? deductions : payroll.deductions,
      overtime: overtime !== undefined ? overtime : payroll.overtime,
      bonuses: bonuses !== undefined ? bonuses : payroll.bonuses,
      tax: tax !== undefined ? tax : payroll.tax,
      netSalary: finalNetSalary.toFixed(2),
      status: status || payroll.status,
      notes: notes !== undefined ? notes : payroll.notes
    });

    const updatedPayroll = await Payroll.findByPk(id, {
      include: [
        { model: Employee, as: 'employee' },
        { model: User, as: 'processor', attributes: ['id', 'firstName', 'lastName', 'email'], required: false }
      ]
    });

    res.json(formatResponse(updatedPayroll, 'Payroll updated successfully'));
  } catch (error) {
    logger.error('Update payroll error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const markAsPaid = async (req, res) => {
  try {
    const { id } = req.params;

    const payroll = await Payroll.findByPk(id);
    if (!payroll) {
      return res.status(404).json(formatResponse(null, 'Payroll record not found', 404));
    }

    if (payroll.status !== 'processed') {
      return res.status(400).json(formatResponse(null, 'Only processed payrolls can be marked as paid', 400));
    }

    await payroll.update({ status: 'paid' });

    res.json(formatResponse(payroll, 'Payroll marked as paid successfully'));
  } catch (error) {
    logger.error('Mark payroll as paid error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getEmployeePayrolls = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const { startDate, endDate } = req.query;

    const where = { employeeId };
    if (startDate || endDate) {
      where.payDate = {};
      if (startDate) where.payDate[Op.gte] = startDate;
      if (endDate) where.payDate[Op.lte] = endDate;
    }

    const payrolls = await Payroll.findAll({
      where,
      order: [['payDate', 'DESC']]
    });

    // Calculate summary
    const totalGross = payrolls.reduce((sum, p) => 
      sum + parseFloat(p.basicSalary) + parseFloat(p.allowances) + parseFloat(p.overtime) + parseFloat(p.bonuses), 0);
    const totalDeductions = payrolls.reduce((sum, p) => sum + parseFloat(p.deductions) + parseFloat(p.tax), 0);
    const totalNet = payrolls.reduce((sum, p) => sum + parseFloat(p.netSalary), 0);

    res.json(formatResponse({
      payrolls,
      summary: {
        totalRecords: payrolls.length,
        totalGross: totalGross.toFixed(2),
        totalDeductions: totalDeductions.toFixed(2),
        totalNet: totalNet.toFixed(2)
      }
    }, 'Employee payrolls retrieved successfully'));
  } catch (error) {
    logger.error('Get employee payrolls error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllPayrolls,
  getPayrollById,
  processPayroll,
  updatePayroll,
  markAsPaid,
  getEmployeePayrolls
};
