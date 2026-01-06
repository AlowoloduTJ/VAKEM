const { Department, Employee } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { generateCode } = require('../../utils/generateId');

const getAllDepartments = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { code: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (status) where.status = status;

    const { count, rows } = await Department.findAndCountAll({
      where,
      include: [
        {
          model: Employee,
          as: 'head',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName'],
          required: false
        },
        {
          model: Department,
          as: 'parent',
          attributes: ['id', 'name', 'code'],
          required: false
        },
        {
          model: Employee,
          as: 'employees',
          attributes: ['id'],
          required: false
        }
      ],
      limit: queryLimit,
      offset,
      order: [['name', 'ASC']]
    });

    // Add employee count to each department
    const departmentsWithCounts = rows.map(dept => {
      const deptData = dept.toJSON();
      deptData.employeeCount = deptData.employees ? deptData.employees.length : 0;
      delete deptData.employees;
      return deptData;
    });

    res.json(formatResponse({
      items: departmentsWithCounts,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Departments retrieved successfully'));
  } catch (error) {
    logger.error('Get departments error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getDepartmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findByPk(id, {
      include: [
        {
          model: Employee,
          as: 'head',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName', 'email', 'phone'],
          required: false
        },
        {
          model: Department,
          as: 'parent',
          attributes: ['id', 'name', 'code'],
          required: false
        },
        {
          model: Employee,
          as: 'employees',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName', 'position', 'status'],
          required: false
        },
        {
          model: Department,
          as: 'children',
          attributes: ['id', 'name', 'code', 'status'],
          required: false
        }
      ]
    });

    if (!department) {
      return res.status(404).json(formatResponse(null, 'Department not found', 404));
    }

    const deptData = department.toJSON();
    deptData.employeeCount = deptData.employees ? deptData.employees.length : 0;

    res.json(formatResponse(deptData, 'Department retrieved successfully'));
  } catch (error) {
    logger.error('Get department by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createDepartment = async (req, res) => {
  try {
    const {
      name,
      description,
      headId,
      parentId
    } = req.body;

    const code = req.body.code || generateCode('DEPT');

    // Check if department name already exists
    const existing = await Department.findOne({ where: { name } });
    if (existing) {
      return res.status(400).json(formatResponse(null, 'Department name already exists', 400));
    }

    // Check if code already exists
    const existingCode = await Department.findOne({ where: { code } });
    if (existingCode) {
      return res.status(400).json(formatResponse(null, 'Department code already exists', 400));
    }

    // Verify head if provided
    if (headId) {
      const head = await Employee.findByPk(headId);
      if (!head) {
        return res.status(400).json(formatResponse(null, 'Invalid department head', 400));
      }
    }

    // Verify parent if provided
    if (parentId) {
      const parent = await Department.findByPk(parentId);
      if (!parent) {
        return res.status(400).json(formatResponse(null, 'Invalid parent department', 400));
      }
    }

    const department = await Department.create({
      name,
      code,
      description,
      headId,
      parentId,
      status: 'active'
    });

    const createdDepartment = await Department.findByPk(department.id, {
      include: [
        {
          model: Employee,
          as: 'head',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName'],
          required: false
        },
        {
          model: Department,
          as: 'parent',
          attributes: ['id', 'name', 'code'],
          required: false
        }
      ]
    });

    res.status(201).json(formatResponse(createdDepartment, 'Department created successfully'));
  } catch (error) {
    logger.error('Create department error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      headId,
      parentId,
      status
    } = req.body;

    const department = await Department.findByPk(id);
    if (!department) {
      return res.status(404).json(formatResponse(null, 'Department not found', 404));
    }

    // Check name uniqueness if changed
    if (name && name !== department.name) {
      const existing = await Department.findOne({ where: { name } });
      if (existing) {
        return res.status(400).json(formatResponse(null, 'Department name already exists', 400));
      }
    }

    // Verify head if changed
    if (headId && headId !== department.headId) {
      const head = await Employee.findByPk(headId);
      if (!head) {
        return res.status(400).json(formatResponse(null, 'Invalid department head', 400));
      }
    }

    // Verify parent if changed (prevent circular references)
    if (parentId && parentId !== department.parentId) {
      if (parentId === id) {
        return res.status(400).json(formatResponse(null, 'Department cannot be its own parent', 400));
      }

      const parent = await Department.findByPk(parentId);
      if (!parent) {
        return res.status(400).json(formatResponse(null, 'Invalid parent department', 400));
      }

      // Check for circular reference
      let currentParent = await Department.findByPk(parentId);
      while (currentParent && currentParent.parentId) {
        if (currentParent.parentId === id) {
          return res.status(400).json(formatResponse(null, 'Circular reference detected', 400));
        }
        currentParent = await Department.findByPk(currentParent.parentId);
      }
    }

    await department.update({
      name: name || department.name,
      description: description !== undefined ? description : department.description,
      headId: headId !== undefined ? headId : department.headId,
      parentId: parentId !== undefined ? parentId : department.parentId,
      status: status || department.status
    });

    const updatedDepartment = await Department.findByPk(id, {
      include: [
        {
          model: Employee,
          as: 'head',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName'],
          required: false
        },
        {
          model: Department,
          as: 'parent',
          attributes: ['id', 'name', 'code'],
          required: false
        }
      ]
    });

    res.json(formatResponse(updatedDepartment, 'Department updated successfully'));
  } catch (error) {
    logger.error('Update department error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findByPk(id);

    if (!department) {
      return res.status(404).json(formatResponse(null, 'Department not found', 404));
    }

    // Check if department has employees
    const employeeCount = await Employee.count({ where: { departmentId: id } });
    if (employeeCount > 0) {
      return res.status(400).json(formatResponse(null, `Cannot delete department with ${employeeCount} employee(s)`, 400));
    }

    // Check if department has sub-departments
    const subDepartmentCount = await Department.count({ where: { parentId: id } });
    if (subDepartmentCount > 0) {
      return res.status(400).json(formatResponse(null, `Cannot delete department with ${subDepartmentCount} sub-department(s)`, 400));
    }

    await department.destroy();
    res.json(formatResponse(null, 'Department deleted successfully'));
  } catch (error) {
    logger.error('Delete department error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getDepartmentStructure = async (req, res) => {
  try {
    const departments = await Department.findAll({
      where: { status: 'active' },
      include: [
        {
          model: Department,
          as: 'children',
          required: false
        },
        {
          model: Employee,
          as: 'head',
          attributes: ['id', 'employeeNumber', 'firstName', 'lastName'],
          required: false
        }
      ],
      order: [['name', 'ASC']]
    });

    // Build hierarchical structure
    const buildTree = (parentId = null) => {
      return departments
        .filter(dept => {
          if (parentId === null) return !dept.parentId;
          return dept.parentId === parentId;
        })
        .map(dept => ({
          ...dept.toJSON(),
          children: buildTree(dept.id)
        }));
    };

    const structure = buildTree();

    res.json(formatResponse(structure, 'Department structure retrieved successfully'));
  } catch (error) {
    logger.error('Get department structure error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getDepartmentStructure
};
