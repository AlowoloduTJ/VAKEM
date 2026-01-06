const { Employee, Department, Attendance, Leave, Payroll, SalaryStructure } = require('../../models');
const { formatResponse, handleError } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const moment = require('moment');
const { sequelize } = require('../../config/database');

const getHeadcountReport = async (req, res) => {
  try {
    const { departmentId, employmentType, status } = req.query;

    const where = {};
    if (departmentId) where.departmentId = departmentId;
    if (employmentType) where.employmentType = employmentType;
    if (status) where.status = status;

    const employees = await Employee.findAll({
      where,
      include: [{ model: Department, as: 'department' }]
    });

    // Group by department
    const byDepartment = employees.reduce((acc, emp) => {
      const deptName = emp.department ? emp.department.name : 'Unassigned';
      if (!acc[deptName]) {
        acc[deptName] = { total: 0, byType: {}, byStatus: {} };
      }
      acc[deptName].total++;
      acc[deptName].byType[emp.employmentType] = (acc[deptName].byType[emp.employmentType] || 0) + 1;
      acc[deptName].byStatus[emp.status] = (acc[deptName].byStatus[emp.status] || 0) + 1;
      return acc;
    }, {});

    // Group by employment type
    const byEmploymentType = employees.reduce((acc, emp) => {
      acc[emp.employmentType] = (acc[emp.employmentType] || 0) + 1;
      return acc;
    }, {});

    // Group by status
    const byStatus = employees.reduce((acc, emp) => {
      acc[emp.status] = (acc[emp.status] || 0) + 1;
      return acc;
    }, {});

    res.json(formatResponse({
      total: employees.length,
      byDepartment,
      byEmploymentType,
      byStatus,
      employees: employees.map(emp => ({
        id: emp.id,
        employeeNumber: emp.employeeNumber,
        name: `${emp.firstName} ${emp.lastName}`,
        department: emp.department ? emp.department.name : 'Unassigned',
        position: emp.position,
        employmentType: emp.employmentType,
        status: emp.status
      }))
    }, 'Headcount report generated successfully'));
  } catch (error) {
    logger.error('Get headcount report error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getAttendanceReport = async (req, res) => {
  try {
    const { startDate, endDate, departmentId, employeeId } = req.query;

    const where = {};
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date[Op.gte] = startDate;
      if (endDate) where.date[Op.lte] = endDate;
    }

    const attendanceQuery = {
      where,
      include: [
        {
          model: Employee,
          as: 'employee',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName', 'departmentId'],
          include: [
            {
              model: Department,
              as: 'department',
              attributes: ['id', 'name'],
              required: false
            }
          ]
        }
      ]
    };

    if (employeeId) {
      attendanceQuery.where.employeeId = employeeId;
    } else if (departmentId) {
      attendanceQuery.include[0].where = { departmentId };
    }

    const attendances = await Attendance.findAll(attendanceQuery);

    // Calculate statistics
    const totalDays = attendances.length;
    const presentDays = attendances.filter(a => a.status === 'present' || a.status === 'late').length;
    const absentDays = attendances.filter(a => a.status === 'absent').length;
    const lateDays = attendances.filter(a => a.status === 'late').length;
    const totalHours = attendances.reduce((sum, a) => sum + parseFloat(a.hoursWorked || 0), 0);
    const totalOvertime = attendances.reduce((sum, a) => sum + parseFloat(a.overtimeHours || 0), 0);

    // Group by employee
    const byEmployee = attendances.reduce((acc, att) => {
      const empId = att.employeeId;
      if (!acc[empId]) {
        acc[empId] = {
          employee: {
            id: att.employee.id,
            employeeNumber: att.employee.employeeNumber,
            name: `${att.employee.firstName} ${att.employee.lastName}`,
            department: att.employee.department ? att.employee.department.name : 'Unassigned'
          },
          totalDays: 0,
          presentDays: 0,
          absentDays: 0,
          lateDays: 0,
          totalHours: 0,
          totalOvertime: 0
        };
      }
      acc[empId].totalDays++;
      if (att.status === 'present' || att.status === 'late') acc[empId].presentDays++;
      if (att.status === 'absent') acc[empId].absentDays++;
      if (att.status === 'late') acc[empId].lateDays++;
      acc[empId].totalHours += parseFloat(att.hoursWorked || 0);
      acc[empId].totalOvertime += parseFloat(att.overtimeHours || 0);
      return acc;
    }, {});

    res.json(formatResponse({
      period: { startDate, endDate },
      summary: {
        totalDays,
        presentDays,
        absentDays,
        lateDays,
        totalHours: totalHours.toFixed(2),
        totalOvertime: totalOvertime.toFixed(2),
        attendanceRate: totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(2) : 0
      },
      byEmployee: Object.values(byEmployee)
    }, 'Attendance report generated successfully'));
  } catch (error) {
    logger.error('Get attendance report error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getLeaveReport = async (req, res) => {
  try {
    const { startDate, endDate, departmentId, leaveTypeId, status } = req.query;

    const where = {};
    if (leaveTypeId) where.leaveTypeId = leaveTypeId;
    if (status) where.status = status;
    if (startDate || endDate) {
      where[Op.or] = [
        {
          startDate: {
            [Op.between]: [startDate || '1900-01-01', endDate || '2099-12-31']
          }
        },
        {
          endDate: {
            [Op.between]: [startDate || '1900-01-01', endDate || '2099-12-31']
          }
        }
      ];
    }

    const { LeaveType } = require('../../models/hr/LeaveType');
    const leaves = await Leave.findAll({
      where,
      include: [
        {
          model: Employee,
          as: 'employee',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName', 'departmentId'],
          include: [
            {
              model: Department,
              as: 'department',
              attributes: ['id', 'name'],
              required: false
            }
          ]
        },
        {
          model: LeaveType,
          as: 'leaveType'
        }
      ]
    });

    // Filter by department if specified
    let filteredLeaves = leaves;
    if (departmentId) {
      filteredLeaves = leaves.filter(l => l.employee.departmentId === departmentId);
    }

    // Calculate statistics
    const totalRequests = filteredLeaves.length;
    const approvedRequests = filteredLeaves.filter(l => l.status === 'approved').length;
    const pendingRequests = filteredLeaves.filter(l => l.status === 'pending').length;
    const rejectedRequests = filteredLeaves.filter(l => l.status === 'rejected').length;
    const totalDays = filteredLeaves.reduce((sum, l) => sum + parseFloat(l.days), 0);

    // Group by leave type
    const byLeaveType = filteredLeaves.reduce((acc, leave) => {
      const typeName = leave.leaveType.name;
      if (!acc[typeName]) {
        acc[typeName] = { requests: 0, days: 0, approved: 0 };
      }
      acc[typeName].requests++;
      acc[typeName].days += parseFloat(leave.days);
      if (leave.status === 'approved') acc[typeName].approved++;
      return acc;
    }, {});

    // Group by employee
    const byEmployee = filteredLeaves.reduce((acc, leave) => {
      const empId = leave.employeeId;
      if (!acc[empId]) {
        acc[empId] = {
          employee: {
            id: leave.employee.id,
            employeeNumber: leave.employee.employeeNumber,
            name: `${leave.employee.firstName} ${leave.employee.lastName}`,
            department: leave.employee.department ? leave.employee.department.name : 'Unassigned'
          },
          requests: 0,
          days: 0,
          approved: 0
        };
      }
      acc[empId].requests++;
      acc[empId].days += parseFloat(leave.days);
      if (leave.status === 'approved') acc[empId].approved++;
      return acc;
    }, {});

    res.json(formatResponse({
      period: { startDate, endDate },
      summary: {
        totalRequests,
        approvedRequests,
        pendingRequests,
        rejectedRequests,
        totalDays: totalDays.toFixed(2),
        approvalRate: totalRequests > 0 ? ((approvedRequests / totalRequests) * 100).toFixed(2) : 0
      },
      byLeaveType,
      byEmployee: Object.values(byEmployee)
    }, 'Leave report generated successfully'));
  } catch (error) {
    logger.error('Get leave report error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getPayrollReport = async (req, res) => {
  try {
    const { startDate, endDate, departmentId, employeeId } = req.query;

    const where = {};
    if (startDate || endDate) {
      where.payDate = {};
      if (startDate) where.payDate[Op.gte] = startDate;
      if (endDate) where.payDate[Op.lte] = endDate;
    }

    const payrollQuery = {
      where,
      include: [
        {
          model: Employee,
          as: 'employee',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName', 'departmentId'],
          include: [
            {
              model: Department,
              as: 'department',
              attributes: ['id', 'name'],
              required: false
            }
          ]
        }
      ]
    };

    if (employeeId) {
      payrollQuery.where.employeeId = employeeId;
    } else if (departmentId) {
      payrollQuery.include[0].where = { departmentId };
    }

    const payrolls = await Payroll.findAll(payrollQuery);

    // Calculate totals
    const totalGross = payrolls.reduce((sum, p) => 
      sum + parseFloat(p.basicSalary) + parseFloat(p.allowances) + parseFloat(p.overtime) + parseFloat(p.bonuses), 0);
    const totalDeductions = payrolls.reduce((sum, p) => sum + parseFloat(p.deductions) + parseFloat(p.tax), 0);
    const totalNet = payrolls.reduce((sum, p) => sum + parseFloat(p.netSalary), 0);

    // Group by employee
    const byEmployee = payrolls.reduce((acc, payroll) => {
      const empId = payroll.employeeId;
      if (!acc[empId]) {
        acc[empId] = {
          employee: {
            id: payroll.employee.id,
            employeeNumber: payroll.employee.employeeNumber,
            name: `${payroll.employee.firstName} ${payroll.employee.lastName}`,
            department: payroll.employee.department ? payroll.employee.department.name : 'Unassigned'
          },
          records: 0,
          totalGross: 0,
          totalDeductions: 0,
          totalNet: 0
        };
      }
      acc[empId].records++;
      acc[empId].totalGross += parseFloat(payroll.basicSalary) + parseFloat(payroll.allowances) + 
                              parseFloat(payroll.overtime) + parseFloat(payroll.bonuses);
      acc[empId].totalDeductions += parseFloat(payroll.deductions) + parseFloat(payroll.tax);
      acc[empId].totalNet += parseFloat(payroll.netSalary);
      return acc;
    }, {});

    // Group by department
    const byDepartment = payrolls.reduce((acc, payroll) => {
      const deptName = payroll.employee.department ? payroll.employee.department.name : 'Unassigned';
      if (!acc[deptName]) {
        acc[deptName] = { totalGross: 0, totalDeductions: 0, totalNet: 0, employees: 0 };
      }
      acc[deptName].totalGross += parseFloat(payroll.basicSalary) + parseFloat(payroll.allowances) + 
                                  parseFloat(payroll.overtime) + parseFloat(payroll.bonuses);
      acc[deptName].totalDeductions += parseFloat(payroll.deductions) + parseFloat(payroll.tax);
      acc[deptName].totalNet += parseFloat(payroll.netSalary);
      acc[deptName].employees++;
      return acc;
    }, {});

    res.json(formatResponse({
      period: { startDate, endDate },
      summary: {
        totalRecords: payrolls.length,
        totalGross: totalGross.toFixed(2),
        totalDeductions: totalDeductions.toFixed(2),
        totalNet: totalNet.toFixed(2)
      },
      byEmployee: Object.values(byEmployee).map(emp => ({
        ...emp,
        totalGross: emp.totalGross.toFixed(2),
        totalDeductions: emp.totalDeductions.toFixed(2),
        totalNet: emp.totalNet.toFixed(2)
      })),
      byDepartment
    }, 'Payroll report generated successfully'));
  } catch (error) {
    logger.error('Get payroll report error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getTurnoverReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const start = startDate || moment().subtract(12, 'months').format('YYYY-MM-DD');
    const end = endDate || moment().format('YYYY-MM-DD');

    // Get all employees
    const allEmployees = await Employee.findAll({
      attributes: ['id', 'hireDate', 'status', 'employmentType']
    });

    // Get terminated employees in period
    const terminated = await Employee.findAll({
      where: {
        status: 'terminated',
        updatedAt: {
          [Op.between]: [start, end]
        }
      }
    });

    // Calculate turnover rate
    const averageHeadcount = allEmployees.filter(e => e.status === 'active').length;
    const turnoverRate = averageHeadcount > 0 ? (terminated.length / averageHeadcount * 100).toFixed(2) : 0;

    // Group by month
    const byMonth = terminated.reduce((acc, emp) => {
      const month = moment(emp.updatedAt).format('YYYY-MM');
      if (!acc[month]) {
        acc[month] = { count: 0, employees: [] };
      }
      acc[month].count++;
      acc[month].employees.push({
        id: emp.id,
        employeeNumber: emp.employeeNumber,
        name: `${emp.firstName} ${emp.lastName}`,
        terminationDate: emp.updatedAt
      });
      return acc;
    }, {});

    res.json(formatResponse({
      period: { startDate: start, endDate: end },
      summary: {
        totalTerminations: terminated.length,
        averageHeadcount,
        turnoverRate: `${turnoverRate}%`
      },
      byMonth
    }, 'Turnover report generated successfully'));
  } catch (error) {
    logger.error('Get turnover report error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getHeadcountReport,
  getAttendanceReport,
  getLeaveReport,
  getPayrollReport,
  getTurnoverReport
};
