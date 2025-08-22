const Sequelize = require("sequelize");


const databaseName = process.env.DATABASE_NAME;
const databaseUsername = process.env.DATABASE_USER;
const databasePassword = process.env.DATABASE_PASSWORD;


const sequelize = new Sequelize(
  databaseName,
  databaseUsername,
  databasePassword,
  {
    dialect: "mysql",
    host: "localhost",
  }
);

module.exports = sequelize;
