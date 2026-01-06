const { Employee, Department, User } = require('../../models');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const createEmployee = async (employeeData) => {
  try {
    return await Employee.create(employeeData);
  } catch (error) {
    logger.error('Create employee error:', error);
    throw error;
  }
};

const updateEmployee = async (employeeId, employeeData) => {
  try {
    const employee = await Employee.findByPk(employeeId);
    if (!employee) {
      throw new Error('Employee not found');
    }

    await employee.update(employeeData);
    return employee;
  } catch (error) {
    logger.error('Update employee error:', error);
    throw error;
  }
};

const getAllEmployees = async (filters = {}) => {
  try {
    const where = {};
    if (filters.departmentId) where.departmentId = filters.departmentId;
    if (filters.status) where.status = filters.status;
    if (filters.search) {
      where[Op.or] = [
        { firstName: { [Op.like]: `%${filters.search}%` } },
        { lastName: { [Op.like]: `%${filters.search}%` } },
        { employeeNumber: { [Op.like]: `%${filters.search}%` } }
      ];
    }

    return await Employee.findAll({
      where,
      include: [
        { model: Department, as: 'department' },
        { model: User, as: 'user' }
      ],
      order: [['createdAt', 'DESC']]
    });
  } catch (error) {
    logger.error('Get all employees error:', error);
    throw error;
  }
};

module.exports = {
  createEmployee,
  updateEmployee,
  getAllEmployees
};
