const { Employee, Department, User } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { generateCode } = require('../../utils/generateId');

const getAllEmployees = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, departmentId, status, employmentType } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { employeeNumber: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (departmentId) where.departmentId = departmentId;
    if (status) where.status = status;
    if (employmentType) where.employmentType = employmentType;

    const { count, rows } = await Employee.findAndCountAll({
      where,
      include: [
        { model: Department, as: 'department' },
        { model: User, as: 'user', attributes: ['id', 'email'], required: false }
      ],
      limit: queryLimit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Employees retrieved successfully'));
  } catch (error) {
    logger.error('Get employees error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByPk(id, {
      include: [
        { model: Department, as: 'department' },
        { model: User, as: 'user', attributes: ['id', 'email'], required: false }
      ]
    });

    if (!employee) {
      return res.status(404).json(formatResponse(null, 'Employee not found', 404));
    }

    res.json(formatResponse(employee, 'Employee retrieved successfully'));
  } catch (error) {
    logger.error('Get employee by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createEmployee = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth,
      gender,
      address,
      departmentId,
      position,
      hireDate,
      employmentType,
      userId
    } = req.body;

    // Generate employee number if not provided
    const employeeNumber = req.body.employeeNumber || generateCode('EMP');

    // Check if employee number already exists
    const existing = await Employee.findOne({ where: { employeeNumber } });
    if (existing) {
      return res.status(400).json(formatResponse(null, 'Employee number already exists', 400));
    }

    // Check if email already exists
    if (email) {
      const existingEmail = await Employee.findOne({ where: { email } });
      if (existingEmail) {
        return res.status(400).json(formatResponse(null, 'Email already exists', 400));
      }
    }

    // Verify department if provided
    if (departmentId) {
      const department = await Department.findByPk(departmentId);
      if (!department) {
        return res.status(400).json(formatResponse(null, 'Invalid department', 400));
      }
    }

    // Verify user if provided
    if (userId) {
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(400).json(formatResponse(null, 'Invalid user', 400));
      }
      // Check if user already has employee record
      const existingEmployee = await Employee.findOne({ where: { userId } });
      if (existingEmployee) {
        return res.status(400).json(formatResponse(null, 'User already has employee record', 400));
      }
    }

    const employee = await Employee.create({
      employeeNumber,
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth,
      gender,
      address,
      departmentId,
      position,
      hireDate: hireDate || new Date(),
      employmentType: employmentType || 'full_time',
      status: 'active',
      userId
    });

    const createdEmployee = await Employee.findByPk(employee.id, {
      include: [
        { model: Department, as: 'department' },
        { model: User, as: 'user', attributes: ['id', 'email'], required: false }
      ]
    });

    res.status(201).json(formatResponse(createdEmployee, 'Employee created successfully'));
  } catch (error) {
    logger.error('Create employee error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth,
      gender,
      address,
      departmentId,
      position,
      employmentType,
      status,
      userId
    } = req.body;

    const employee = await Employee.findByPk(id);
    if (!employee) {
      return res.status(404).json(formatResponse(null, 'Employee not found', 404));
    }

    // Check email uniqueness if changed
    if (email && email !== employee.email) {
      const existingEmail = await Employee.findOne({ where: { email } });
      if (existingEmail) {
        return res.status(400).json(formatResponse(null, 'Email already exists', 400));
      }
    }

    // Verify department if changed
    if (departmentId && departmentId !== employee.departmentId) {
      const department = await Department.findByPk(departmentId);
      if (!department) {
        return res.status(400).json(formatResponse(null, 'Invalid department', 400));
      }
    }

    await employee.update({
      firstName: firstName || employee.firstName,
      lastName: lastName || employee.lastName,
      email: email !== undefined ? email : employee.email,
      phone: phone !== undefined ? phone : employee.phone,
      dateOfBirth: dateOfBirth !== undefined ? dateOfBirth : employee.dateOfBirth,
      gender: gender !== undefined ? gender : employee.gender,
      address: address !== undefined ? address : employee.address,
      departmentId: departmentId !== undefined ? departmentId : employee.departmentId,
      position: position !== undefined ? position : employee.position,
      employmentType: employmentType || employee.employmentType,
      status: status || employee.status,
      userId: userId !== undefined ? userId : employee.userId
    });

    const updatedEmployee = await Employee.findByPk(id, {
      include: [
        { model: Department, as: 'department' },
        { model: User, as: 'user', attributes: ['id', 'email'], required: false }
      ]
    });

    res.json(formatResponse(updatedEmployee, 'Employee updated successfully'));
  } catch (error) {
    logger.error('Update employee error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByPk(id);

    if (!employee) {
      return res.status(404).json(formatResponse(null, 'Employee not found', 404));
    }

    // Soft delete by setting status to terminated
    await employee.update({ status: 'terminated' });

    res.json(formatResponse(null, 'Employee terminated successfully'));
  } catch (error) {
    logger.error('Delete employee error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getEmployeeDocuments = async (req, res) => {
  try {
    const { id } = req.params;
    const { EmployeeDocument } = require('../../models/hr/EmployeeDocument');
    
    const documents = await EmployeeDocument.findAll({
      where: { employeeId: id },
      order: [['createdAt', 'DESC']]
    });

    res.json(formatResponse(documents, 'Employee documents retrieved successfully'));
  } catch (error) {
    logger.error('Get employee documents error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeDocuments
};
