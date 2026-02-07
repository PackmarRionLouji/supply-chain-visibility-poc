const { models } = require('./connection');

async function migrate() {
  try {
    await models.sequelize.sync({ force: false });
    console.log('Migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
