const { Setting } = require('../../server/models/admin/Setting');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const settings = [
      {
        key: 'system.name',
        value: 'VAKEM Logistics Enterprise Management System',
        category: 'general',
        description: 'System name',
        isPublic: true
      },
      {
        key: 'system.timezone',
        value: 'Africa/Lagos',
        category: 'general',
        description: 'System timezone',
        isPublic: true
      },
      {
        key: 'system.language',
        value: 'en',
        category: 'general',
        description: 'System language',
        isPublic: true
      },
      {
        key: 'session.timeout',
        value: '30',
        category: 'security',
        description: 'Session timeout in minutes',
        isPublic: false
      },
      {
        key: 'session.maxLoginAttempts',
        value: '5',
        category: 'security',
        description: 'Maximum login attempts before lockout',
        isPublic: false
      },
      {
        key: 'backup.frequency',
        value: '30',
        category: 'backup',
        description: 'Backup frequency in minutes',
        isPublic: false
      },
      {
        key: 'backup.retention',
        value: '30',
        category: 'backup',
        description: 'Backup retention in days',
        isPublic: false
      },
      {
        key: 'notification.email.enabled',
        value: 'true',
        category: 'notification',
        description: 'Enable email notifications',
        isPublic: false
      },
      {
        key: 'notification.sms.enabled',
        value: 'true',
        category: 'notification',
        description: 'Enable SMS notifications',
        isPublic: false
      },
      {
        key: 'company.name',
        value: 'VAKEM LOGISTICS LIMITED',
        category: 'company',
        description: 'Company name',
        isPublic: true
      },
      {
        key: 'company.currency',
        value: 'NGN',
        category: 'company',
        description: 'Default currency',
        isPublic: true
      }
    ];

    for (const setting of settings) {
      await Setting.findOrCreate({
        where: { key: setting.key },
        defaults: setting
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await Setting.destroy({ where: {} });
  }
};
