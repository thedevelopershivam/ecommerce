const Sequelize = require("sequelize");
const userModel = require("../../models/auth/user.model");

const variantSchema = {
  name: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: " cannot be null",
      },
      notEmpty: {
        msg: "Name cannot be empty",
      },
    },
  },
  shortDescription: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Description cannot be null",
      },
      notEmpty: {
        msg: "Description cannot be empty",
      },
      len: {
        args: [10, 300],
        msg: "Description must be between 10 and 300 characters",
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
  categoryId: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: {
      model: "categories",
      key: "id",
    },
  },
  languageId:{
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "languages",
      key: "id",
    },
    validate: {
      allowNull: {
        msg: "Language ID cannot be null!",
      },
      notEmpty: {
        msg: "Language ID cannot be empty!",
      },
    },
  },
  slug: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  status: {
    type: Sequelize.ENUM("active", "not active"),
    allowNull: false,
    defaultValue: "active",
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

module.exports = categorySchema;
