const Sequelize = require("sequelize");

const brandSchema = {
  country: {
    type: Sequelize.STRING(120),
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
  code: {
    type: Sequelize.STRING(10),
    allowNull: false,
    validate: {
      notNull: {
        msg: "Code cannot be null",
      },
      notEmpty: {
        msg: "Code cannot be empty",
      },
    },
  },
  status: {
    type: Sequelize.ENUM,
    values: ["0", "1"],
    defaultValue: "1"
  },
  slug: {
    type: Sequelize.STRING,
    allowNull: false,
  },
};

module.exports = brandSchema;
