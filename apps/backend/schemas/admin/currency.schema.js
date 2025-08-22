const Sequelize = require("sequelize");

const currencySchema = {
  name: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Currency name cannot be null!",
      },
      notEmpty: {
        msg: "Currency name cannot be empty!",
      },
    },
  },
  symbol: {
    type: Sequelize.STRING(10),
    allowNull: false,
    validate: {
      notNull: {
        msg: "Currency symbol code cannot be null!",
      },
      notEmpty: {
        msg: "Currency symbol code cannot be empty!",
      },
    },
  },
  code: {
    type: Sequelize.STRING(10),
    allowNull: false,
    validate: {
      notNull: {
        msg: "Currency code cannot be null!",
      },
      notEmpty: {
        msg: "Currency code cannot be empty!",
      },
    },
  },
};

module.exports = currencySchema;
