const Sequelize = require("sequelize");
const userModel = require("../../models/auth/user.model");

const inventorySchema = {
  productId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "products",
      key: "id",
    },
  },
  quantity: {
    type: Sequelize.INTEGER,
    allowNull: true,
    comment: "Null means unlimited!",
    validate: {
      isInt: {
        msg: "Quantity must be an integer",
      },
      min: {
        args: [0],
        msg: "Quantity cannot be negative",
      },
    },
  },
  lowStockThreshold: {
    type: Sequelize.INTEGER,
    allowNull: true,
    comment: "If not define means ulmited ",
  },
};

module.exports = inventorySchema;
