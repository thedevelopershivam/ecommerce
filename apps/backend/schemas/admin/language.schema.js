const Sequelize = require("sequelize");
const userModel = require("../../models/auth/user.model");
const languageSchema = {
  name: {
    type: Sequelize.STRING,
    allowNull: false,
    unique: true,
    validate: {
      notNull: {
        msg: "Name cannot be null",
      },
      notEmpty: {
        msg: "Name cannot be empty",
      },
    },
  },
  status: {
    type: Sequelize.ENUM("active", "not active"),
    allowNull: false,
    validate: {
      notNull: {
        msg: "Status cannot be null",
      },
      notEmpty: {
        msg: "Status cannot be empty",
      },
    },
  },
  code: {
    type: Sequelize.STRING(10),
    allowNull: false,
    validate: {
      notNull: {
        msg: "Name cannot be null",
      },
      notEmpty: {
        msg: "Name cannot be empty",
      },
    },
  },
};

module.exports = languageSchema;