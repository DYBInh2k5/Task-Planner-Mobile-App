const { Sequelize } = require('sequelize');
const path = require('path');

let sequelize;

if (process.env.DATABASE_URL && process.env.NODE_ENV !== 'test') {
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectModule: require('pg'),
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false,
    define: {
      timestamps: true,
      underscored: false,
    },
  });
} else {
  // SQLite database - file sẽ được tạo tự động (dùng :memory: khi chạy test)
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.NODE_ENV === 'test'
      ? ':memory:'
      : path.join(__dirname, '../database/app.db'),
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    define: {
      timestamps: true,
      underscored: false,
    },
  });
}

let syncPromise = null;

const connectDB = async () => {
  if (syncPromise) return syncPromise;

  syncPromise = (async () => {
    try {
      await sequelize.authenticate();
      console.log('Database connected successfully');

      await sequelize.sync({ alter: process.env.NODE_ENV !== 'production' });
      console.log('Database synchronized');
    } catch (error) {
      syncPromise = null;
      console.error('Database connection error:', error);
      if (require.main === module || !process.env.VERCEL) {
        process.exit(1);
      }
      throw error;
    }
  })();

  return syncPromise;
};

module.exports = { sequelize, connectDB };
