// backend/config/config.js

// 1. Load the environment variables from the .env file
// The path ensures it looks one directory up from 'config'
require('dotenv').config({ path: __dirname + '/../.env' }); 

module.exports = {
  development: {
    // Dynamically pull values from process.env
    username: 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres"
  },
};