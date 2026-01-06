const { Approval, ApprovalWorkflow, User } = require('../../models');
const { formatResponse, handleError, paginate } = require('../../utils/helpers');
const { Op } = require('sequelize');
const logger = require('../../utils/logger');
const { STATUS } = require('../../utils/constants');

const getAllApprovals = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, type, requestedBy } = req.query;
    const { offset, limit: queryLimit } = paginate(page, limit);

    const where = {};
    if (status) where.status = status;
    if (type) where.type = type;
    if (requestedBy) where.requestedBy = requestedBy;

    // If not admin, only show approvals for current user or pending approvals
    if (req.user.role.name !== 'super_admin' && req.user.role.name !== 'admin') {
      where[Op.or] = [
        { requestedBy: req.user.id },
        { status: 'pending' }
      ];
    }

    const { count, rows } = await Approval.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'requester',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'approver',
          attributes: ['id', 'firstName', 'lastName', 'email'],
          required: false
        },
        {
          model: ApprovalWorkflow,
          as: 'workflow',
          required: false
        }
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
    }, 'Approvals retrieved successfully'));
  } catch (error) {
    logger.error('Get approvals error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getApprovalById = async (req, res) => {
  try {
    const { id } = req.params;
    const approval = await Approval.findByPk(id, {
      include: [
        {
          model: User,
          as: 'requester',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'approver',
          attributes: ['id', 'firstName', 'lastName', 'email'],
          required: false
        },
        {
          model: ApprovalWorkflow,
          as: 'workflow',
          required: false
        }
      ]
    });

    if (!approval) {
      return res.status(404).json(formatResponse(null, 'Approval not found', 404));
    }

    res.json(formatResponse(approval, 'Approval retrieved successfully'));
  } catch (error) {
    logger.error('Get approval by ID error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const createApproval = async (req, res) => {
  try {
    const {
      type,
      referenceType,
      referenceId,
      title,
      description,
      data,
      workflowId
    } = req.body;

    // Check if workflow exists if provided
    let workflow = null;
    if (workflowId) {
      workflow = await ApprovalWorkflow.findByPk(workflowId);
      if (!workflow) {
        return res.status(400).json(formatResponse(null, 'Invalid workflow', 400));
      }
    }

    const approval = await Approval.create({
      type,
      referenceType,
      referenceId,
      title,
      description,
      data: data || {},
      status: STATUS.PENDING,
      requestedBy: req.user.id,
      workflowId: workflowId || null
    });

    const createdApproval = await Approval.findByPk(approval.id, {
      include: [
        {
          model: User,
          as: 'requester',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: ApprovalWorkflow,
          as: 'workflow',
          required: false
        }
      ]
    });

    res.status(201).json(formatResponse(createdApproval, 'Approval request created successfully'));
  } catch (error) {
    logger.error('Create approval error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const approveRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { comments } = req.body;

    const approval = await Approval.findByPk(id);
    if (!approval) {
      return res.status(404).json(formatResponse(null, 'Approval not found', 404));
    }

    if (approval.status !== STATUS.PENDING) {
      return res.status(400).json(formatResponse(null, 'Approval is not pending', 400));
    }

    // Check if user has permission to approve
    // This can be enhanced with workflow-based approval logic
    const canApprove = req.user.role.name === 'super_admin' || 
                      req.user.role.name === 'admin' || 
                      req.user.role.name === 'manager';

    if (!canApprove) {
      return res.status(403).json(formatResponse(null, 'Insufficient permissions to approve', 403));
    }

    await approval.update({
      status: STATUS.APPROVED,
      approvedBy: req.user.id,
      approvedAt: new Date(),
      comments: comments || approval.comments
    });

    const updatedApproval = await Approval.findByPk(id, {
      include: [
        {
          model: User,
          as: 'requester',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'approver',
          attributes: ['id', 'firstName', 'lastName', 'email']
        }
      ]
    });

    res.json(formatResponse(updatedApproval, 'Approval request approved successfully'));
  } catch (error) {
    logger.error('Approve request error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const rejectRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { comments } = req.body;

    if (!comments) {
      return res.status(400).json(formatResponse(null, 'Rejection comments are required', 400));
    }

    const approval = await Approval.findByPk(id);
    if (!approval) {
      return res.status(404).json(formatResponse(null, 'Approval not found', 404));
    }

    if (approval.status !== STATUS.PENDING) {
      return res.status(400).json(formatResponse(null, 'Approval is not pending', 400));
    }

    // Check if user has permission to reject
    const canReject = req.user.role.name === 'super_admin' || 
                     req.user.role.name === 'admin' || 
                     req.user.role.name === 'manager';

    if (!canReject) {
      return res.status(403).json(formatResponse(null, 'Insufficient permissions to reject', 403));
    }

    await approval.update({
      status: STATUS.REJECTED,
      approvedBy: req.user.id,
      approvedAt: new Date(),
      comments
    });

    const updatedApproval = await Approval.findByPk(id, {
      include: [
        {
          model: User,
          as: 'requester',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'approver',
          attributes: ['id', 'firstName', 'lastName', 'email']
        }
      ]
    });

    res.json(formatResponse(updatedApproval, 'Approval request rejected successfully'));
  } catch (error) {
    logger.error('Reject request error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const getPendingApprovals = async (req, res) => {
  try {
    const pendingApprovals = await Approval.findAll({
      where: { status: STATUS.PENDING },
      include: [
        {
          model: User,
          as: 'requester',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: ApprovalWorkflow,
          as: 'workflow',
          required: false
        }
      ],
      order: [['createdAt', 'ASC']]
    });

    res.json(formatResponse(pendingApprovals, 'Pending approvals retrieved successfully'));
  } catch (error) {
    logger.error('Get pending approvals error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

const cancelApproval = async (req, res) => {
  try {
    const { id } = req.params;

    const approval = await Approval.findByPk(id);
    if (!approval) {
      return res.status(404).json(formatResponse(null, 'Approval not found', 404));
    }

    // Only requester or admin can cancel
    if (approval.requestedBy !== req.user.id && 
        req.user.role.name !== 'super_admin' && 
        req.user.role.name !== 'admin') {
      return res.status(403).json(formatResponse(null, 'Insufficient permissions to cancel', 403));
    }

    if (approval.status !== STATUS.PENDING) {
      return res.status(400).json(formatResponse(null, 'Only pending approvals can be cancelled', 400));
    }

    await approval.update({
      status: STATUS.CANCELLED
    });

    res.json(formatResponse(approval, 'Approval request cancelled successfully'));
  } catch (error) {
    logger.error('Cancel approval error:', error);
    res.status(500).json(formatResponse(null, handleError(error).message, 500));
  }
};

module.exports = {
  getAllApprovals,
  getApprovalById,
  createApproval,
  approveRequest,
  rejectRequest,
  getPendingApprovals,
  cancelApproval
};
