const Sequelize = require("sequelize");

const attributeSchema = {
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
};

module.exports = attributeSchema;
