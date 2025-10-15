const knex = require('knex');
require('dotenv').config();

const db = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'rent_reminder'
  },
  migrations: {
    directory: __dirname + '/../../database/migrations'
  },
  seeds: {
    directory: __dirname + '/../../database/seeds'
  },
  pool: {
    min: 2,
    max: 10
  }
});

// Test database connection
db.raw('SELECT 1')
  .then(() => {
    console.log('✅ Database connected successfully');
  })
  .catch((error) => {
    console.error('❌ Database connection failed:', error);
  });

module.exports = db;
