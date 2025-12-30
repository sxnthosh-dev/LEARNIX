const { Sequelize } = require('sequelize');
const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, NODE_ENV } = require('./env');

// Use SQLite for development, MySQL for production
const isDevelopment = NODE_ENV === 'development';

const sequelize = isDevelopment
  ? new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
  })
  : new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  });

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log(`✅ ${isDevelopment ? 'SQLite' : 'MySQL'} database connected successfully`);

    // Sync all models with database
    await sequelize.sync({ force: isDevelopment, alter: !isDevelopment });
    console.log('📊 Database models synchronized');
  } catch (error) {
    console.error('❌ Database connection error:', error);
    if (isDevelopment) {
      console.log('💡 For production, ensure MySQL is running and environment variables are set');
    }
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };