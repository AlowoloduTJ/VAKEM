const { Permission, Role } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');

const getAllPermissions = async (req, res) => {
  try {
    const { page = 1, limit = 50, search, resource } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (resource) where.resource = resource;

    const { count, rows } = await Permission.findAndCountAll({
      where,
      include: [
        {
          model: Role,
          as: 'roles',
          through: { attributes: [] },
          attributes: ['id', 'name'],
          required: false
        }
      ],
      limit: queryLimit,
      offset,
      order: [['resource', 'ASC'], ['name', 'ASC']]
    });

    res.json(formatResponse({
      items: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: queryLimit,
        pages: Math.ceil(count / queryLimit)
      }
    }, 'Permissions retrieved successfully'));
  } catch (error) {
    logger.error('Get permissions error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getPermissionById = async (req, res) => {
  try {
    const { id } = req.params;
    const permission = await Permission.findByPk(id, {
      include: [
        {
          model: Role,
          as: 'roles',
          through: { attributes: [] },
          attributes: ['id', 'name', 'description']
        }
      ]
    });

    if (!permission) {
      return res.status(404).json(formatResponse(null, 'Permission not found', 404));
    }

    res.json(formatResponse(permission, 'Permission retrieved successfully'));
  } catch (error) {
    logger.error('Get permission by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createPermission = async (req, res) => {
  try {
    const { name, description, resource, action } = req.body;

    // Check if permission name already exists
    const existingPermission = await Permission.findOne({ where: { name } });
    if (existingPermission) {
      return res.status(400).json(formatResponse(null, 'Permission name already exists', 400));
    }

    const permission = await Permission.create({
      name,
      description,
      resource,
      action
    });

    res.status(201).json(formatResponse(permission, 'Permission created successfully'));
  } catch (error) {
    logger.error('Create permission error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const updatePermission = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, resource, action } = req.body;

    const permission = await Permission.findByPk(id);
    if (!permission) {
      return res.status(404).json(formatResponse(null, 'Permission not found', 404));
    }

    // Check name uniqueness if changed
    if (name && name !== permission.name) {
      const existingPermission = await Permission.findOne({ where: { name } });
      if (existingPermission) {
        return res.status(400).json(formatResponse(null, 'Permission name already exists', 400));
      }
    }

    await permission.update({
      name: name || permission.name,
      description: description !== undefined ? description : permission.description,
      resource: resource !== undefined ? resource : permission.resource,
      action: action !== undefined ? action : permission.action
    });

    res.json(formatResponse(permission, 'Permission updated successfully'));
  } catch (error) {
    logger.error('Update permission error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const deletePermission = async (req, res) => {
  try {
    const { id } = req.params;

    const permission = await Permission.findByPk(id);
    if (!permission) {
      return res.status(404).json(formatResponse(null, 'Permission not found', 404));
    }

    // Check if permission is assigned to any roles
    const roleCount = await Role.count({
      include: [
        {
          model: Permission,
          as: 'permissions',
          where: { id },
          through: { attributes: [] }
        }
      ]
    });

    if (roleCount > 0) {
      return res.status(400).json(formatResponse(null, `Cannot delete permission assigned to ${roleCount} role(s)`, 400));
    }

    await permission.destroy();
    res.json(formatResponse(null, 'Permission deleted successfully'));
  } catch (error) {
    logger.error('Delete permission error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getPermissionsByResource = async (req, res) => {
  try {
    const { resource } = req.params;
    const permissions = await Permission.findAll({
      where: { resource },
      order: [['name', 'ASC']]
    });

    res.json(formatResponse(permissions, 'Permissions retrieved successfully'));
  } catch (error) {
    logger.error('Get permissions by resource error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllPermissions,
  getPermissionById,
  createPermission,
  updatePermission,
  deletePermission,
  getPermissionsByResource
};
