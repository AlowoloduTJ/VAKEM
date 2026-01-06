const { Role, Permission, User } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { ROLES } = require('../../utils/constants');

const getAllRoles = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (status) where.status = status;

    const { count, rows } = await Role.findAndCountAll({
      where,
      include: [
        {
          model: Permission,
          as: 'permissions',
          through: { attributes: [] }
        },
        {
          model: User,
          as: 'users',
          attributes: ['id'],
          required: false
        }
      ],
      limit: queryLimit,
      offset,
      order: [['name', 'ASC']]
    });

    // Add user count to each role
    const rolesWithCounts = rows.map(role => {
      const roleData = role.toJSON();
      roleData.userCount = roleData.users ? roleData.users.length : 0;
      delete roleData.users;
      return roleData;
    });

    res.json(formatResponse({
      items: rolesWithCounts,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Roles retrieved successfully'));
  } catch (error) {
    logger.error('Get roles error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getRoleById = async (req, res) => {
  try {
    const { id } = req.params;
    const role = await Role.findByPk(id, {
      include: [
        {
          model: Permission,
          as: 'permissions',
          through: { attributes: [] }
        },
        {
          model: User,
          as: 'users',
          attributes: ['id', 'firstName', 'lastName', 'email', 'status'],
          required: false
        }
      ]
    });

    if (!role) {
      return res.status(404).json(formatResponse(null, 'Role not found', 404));
    }

    const roleData = role.toJSON();
    roleData.userCount = roleData.users ? roleData.users.length : 0;

    res.json(formatResponse(roleData, 'Role retrieved successfully'));
  } catch (error) {
    logger.error('Get role by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createRole = async (req, res) => {
  try {
    const { name, description, permissionIds } = req.body;

    // Check if role name already exists
    const existingRole = await Role.findOne({ where: { name } });
    if (existingRole) {
      return res.status(400).json(formatResponse(null, 'Role name already exists', 400));
    }

    // Prevent creating super_admin role
    if (name === ROLES.SUPER_ADMIN) {
      return res.status(400).json(formatResponse(null, 'Cannot create super_admin role', 400));
    }

    const role = await Role.create({
      name,
      description,
      status: 'active'
    });

    // Assign permissions if provided
    if (permissionIds && permissionIds.length > 0) {
      const permissions = await Permission.findAll({
        where: { id: { [Op.in]: permissionIds } }
      });
      await role.setPermissions(permissions);
    }

    const createdRole = await Role.findByPk(role.id, {
      include: [
        {
          model: Permission,
          as: 'permissions',
          through: { attributes: [] }
        }
      ]
    });

    res.status(201).json(formatResponse(createdRole, 'Role created successfully'));
  } catch (error) {
    logger.error('Create role error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, status, permissionIds } = req.body;

    const role = await Role.findByPk(id);
    if (!role) {
      return res.status(404).json(formatResponse(null, 'Role not found', 404));
    }

    // Prevent modifying super_admin role
    if (role.name === ROLES.SUPER_ADMIN) {
      return res.status(400).json(formatResponse(null, 'Cannot modify super_admin role', 400));
    }

    // Check name uniqueness if changed
    if (name && name !== role.name) {
      const existingRole = await Role.findOne({ where: { name } });
      if (existingRole) {
        return res.status(400).json(formatResponse(null, 'Role name already exists', 400));
      }
    }

    await role.update({
      name: name || role.name,
      description: description !== undefined ? description : role.description,
      status: status || role.status
    });

    // Update permissions if provided
    if (permissionIds !== undefined) {
      const permissions = await Permission.findAll({
        where: { id: { [Op.in]: permissionIds } }
      });
      await role.setPermissions(permissions);
    }

    const updatedRole = await Role.findByPk(id, {
      include: [
        {
          model: Permission,
          as: 'permissions',
          through: { attributes: [] }
        }
      ]
    });

    res.json(formatResponse(updatedRole, 'Role updated successfully'));
  } catch (error) {
    logger.error('Update role error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;

    const role = await Role.findByPk(id);
    if (!role) {
      return res.status(404).json(formatResponse(null, 'Role not found', 404));
    }

    // Prevent deleting super_admin role
    if (role.name === ROLES.SUPER_ADMIN) {
      return res.status(400).json(formatResponse(null, 'Cannot delete super_admin role', 400));
    }

    // Check if role has users
    const userCount = await User.count({ where: { roleId: id } });
    if (userCount > 0) {
      return res.status(400).json(formatResponse(null, `Cannot delete role with ${userCount} user(s) assigned`, 400));
    }

    await role.destroy();
    res.json(formatResponse(null, 'Role deleted successfully'));
  } catch (error) {
    logger.error('Delete role error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getRolePermissions = async (req, res) => {
  try {
    const { id } = req.params;
    const role = await Role.findByPk(id, {
      include: [
        {
          model: Permission,
          as: 'permissions',
          through: { attributes: [] }
        }
      ]
    });

    if (!role) {
      return res.status(404).json(formatResponse(null, 'Role not found', 404));
    }

    res.json(formatResponse(role.permissions, 'Role permissions retrieved successfully'));
  } catch (error) {
    logger.error('Get role permissions error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole,
  getRolePermissions
};
