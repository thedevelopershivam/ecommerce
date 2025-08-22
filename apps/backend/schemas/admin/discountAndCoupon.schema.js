const Sequelize = require("sequelize");

const discountCouponSchema = {
  name: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "Coupon name cannot be null!" },
      notEmpty: { msg: "Coupon name cannot be empty!" },
    },
  },
  discountType: {
    type: Sequelize.ENUM,
    values: ["percent", "fixed"],
    defaultValue: "fixed",
  },
  discount: {
    type: Sequelize.DOUBLE(7, 2),
    allowNull: false,
    validate: {
      notNull: { msg: "Discount cannot be null!" },
      notEmpty: { msg: "Discount cannot be empty!" },
      isValidDiscount(value) {
        if (this.discountType === "percent" && value > 70) {
          throw new Error("Percentage discount cannot exceed 70%");
        }
      },
    },
  },
  startDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  endDate: {
    type: Sequelize.DATE,
    allowNull: true,
    validate: {
      isValidEndDate(value) {
        if (this.startDate && value && value < this.startDate) {
          throw new Error(
            "End date must be greater than or equal to start date"
          );
        }
      },
    },
  },

  languageId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "languages",
      key: "id",
    },
    validate: {
      notNull: { msg: "language cannot be null!" },
      notEmpty: { msg: "language cannot be empty!" },
    },
  },
  status: {
    type: Sequelize.ENUM,
    values: ["0", "1"],
    defaultValue: "1",
  },
};

module.exports = discountCouponSchema;
