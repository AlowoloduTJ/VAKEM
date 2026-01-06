'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Production Orders
    await queryInterface.createTable('production_orders', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      orderNumber: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      productName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      unit: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'pcs'
      },
      plannedStartDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      plannedCompletionDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      actualStartDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      actualCompletionDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('pending', 'approved', 'in_progress', 'completed', 'cancelled'),
        defaultValue: 'pending'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // Material Requisitions
    await queryInterface.createTable('material_requisitions', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      requisitionNumber: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      productionOrderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'production_orders',
          key: 'id'
        }
      },
      status: {
        type: Sequelize.ENUM('pending', 'approved', 'rejected', 'fulfilled'),
        defaultValue: 'pending'
      },
      requestedBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      approvedBy: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      approvalDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      rejectionReason: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // Material Requisition Items
    await queryInterface.createTable('material_requisition_items', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      materialRequisitionId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'material_requisitions',
          key: 'id'
        }
      },
      inventoryId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'inventory',
          key: 'id'
        }
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      unit: {
        type: Sequelize.STRING,
        allowNull: false
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // Finished Goods
    await queryInterface.createTable('finished_goods', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      productionOrderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'production_orders',
          key: 'id'
        }
      },
      productName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      unit: {
        type: Sequelize.STRING,
        allowNull: false
      },
      qualityStatus: {
        type: Sequelize.ENUM('pending', 'passed', 'failed'),
        defaultValue: 'pending'
      },
      location: {
        type: Sequelize.STRING,
        allowNull: true
      },
      createdBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // Work In Progress
    await queryInterface.createTable('work_in_progress', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      productionOrderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'production_orders',
          key: 'id'
        }
      },
      stage: {
        type: Sequelize.STRING,
        allowNull: false
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      unit: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'pcs'
      },
      startDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      expectedCompletionDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      actualCompletionDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('in_progress', 'on_hold', 'completed', 'cancelled'),
        defaultValue: 'in_progress'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // Quality Control
    await queryInterface.createTable('quality_control', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      productionOrderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'production_orders',
          key: 'id'
        }
      },
      finishedGoodsId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'finished_goods',
          key: 'id'
        }
      },
      inspectionDate: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      inspectorId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      testType: {
        type: Sequelize.STRING,
        allowNull: false
      },
      quantityTested: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      quantityPassed: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
      },
      quantityFailed: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
      },
      passRate: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('pending', 'passed', 'failed', 'conditional'),
        defaultValue: 'pending'
      },
      remarks: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      testResults: {
        type: Sequelize.JSON,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // Production Schedules
    await queryInterface.createTable('production_schedules', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      productionOrderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'production_orders',
          key: 'id'
        }
      },
      scheduledDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      scheduledStartTime: {
        type: Sequelize.TIME,
        allowNull: true
      },
      scheduledEndTime: {
        type: Sequelize.TIME,
        allowNull: true
      },
      actualStartTime: {
        type: Sequelize.DATE,
        allowNull: true
      },
      actualEndTime: {
        type: Sequelize.DATE,
        allowNull: true
      },
      productionLine: {
        type: Sequelize.STRING,
        allowNull: true
      },
      assignedTeam: {
        type: Sequelize.STRING,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('scheduled', 'in_progress', 'completed', 'cancelled', 'delayed'),
        defaultValue: 'scheduled'
      },
      priority: {
        type: Sequelize.ENUM('low', 'medium', 'high', 'urgent'),
        defaultValue: 'medium'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // Wastage
    await queryInterface.createTable('wastage', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      productionOrderId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'production_orders',
          key: 'id'
        }
      },
      materialId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'inventory',
          key: 'id'
        }
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      unit: {
        type: Sequelize.STRING,
        allowNull: false
      },
      wastageType: {
        type: Sequelize.ENUM('normal', 'abnormal', 'scrap', 'defective'),
        defaultValue: 'normal'
      },
      reason: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      cost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
      },
      recordedBy: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      approvedBy: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      status: {
        type: Sequelize.ENUM('pending', 'approved', 'rejected'),
        defaultValue: 'pending'
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('wastage');
    await queryInterface.dropTable('production_schedules');
    await queryInterface.dropTable('quality_control');
    await queryInterface.dropTable('work_in_progress');
    await queryInterface.dropTable('finished_goods');
    await queryInterface.dropTable('material_requisition_items');
    await queryInterface.dropTable('material_requisitions');
    await queryInterface.dropTable('production_orders');
  }
};
