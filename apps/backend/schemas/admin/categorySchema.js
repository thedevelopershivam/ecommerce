const Sequelize = require("sequelize");
const userModel = require("../../models/auth/user.model");
const categorySchema = {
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
  slug: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  status: {
    type: Sequelize.ENUM("active", "not active"),
    allowNull: false,
    defaultValue: "active",
  },
  languageId:{
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 1,
    references: {
      model: "languages",
      key: "id",
    },
    validate: {
      notNull: {
        msg: "Language ID cannot be null!",
      },
      notEmpty: {
        msg: "Language ID cannot be empty!",
      },
    },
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
