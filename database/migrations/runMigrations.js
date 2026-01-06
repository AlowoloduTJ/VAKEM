require('dotenv').config({ path: require('path').join(__dirname, '../../server/.env') });
const { sequelize } = require('../../server/config/database');
const fs = require('fs');
const path = require('path');

const runMigrations = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    const migrationFiles = fs.readdirSync(__dirname)
      .filter(file => file.endsWith('.js') && file !== 'runMigrations.js')
      .sort();

    for (const file of migrationFiles) {
      console.log(`Running migration: ${file}`);
      const migration = require(path.join(__dirname, file));
      await migration.up(sequelize.getQueryInterface(), sequelize.constructor);
      console.log(`✓ Completed: ${file}`);
    }

    console.log('All migrations completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

runMigrations();
