const Sequelize = require("sequelize");
const userModel = require("../../models/auth/user.model");

const fileSchema = {
  productId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "products",
      key: "id",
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
  userId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "users",
      key: "id",
    },
  },
  
};

module.exports = fileSchema;
