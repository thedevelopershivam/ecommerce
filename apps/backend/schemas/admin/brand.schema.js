const Sequelize = require("sequelize");
const userModel = require("../../models/auth/user.model");
const brandSchema = {
  name: {
    type: Sequelize.STRING,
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
  realFile: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "File cannot be null",
      },
      notEmpty: {
        msg: "File cannot be empty",
      },
    },
  },
  compressFile: {
    type: Sequelize.STRING,
  },
  slug: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  languageId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "languages",
      key: "id"
    }
  },
  userId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "users",
      key: "id",
    },
  },
};

module.exports = brandSchema;