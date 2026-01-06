require('dotenv').config({ path: require('path').join(__dirname, '../../server/.env') });
const { sequelize } = require('../../server/config/database');
const fs = require('fs');
const path = require('path');

const runSeeds = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');

    const seedFiles = fs.readdirSync(__dirname)
      .filter(file => file.endsWith('.js') && file !== 'runSeeds.js')
      .sort();

    for (const file of seedFiles) {
      console.log(`Running seed: ${file}`);
      const seed = require(path.join(__dirname, file));
      await seed.up(sequelize.getQueryInterface(), sequelize.constructor);
      console.log(`✓ Completed: ${file}`);
    }

    console.log('All seeds completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

runSeeds();
