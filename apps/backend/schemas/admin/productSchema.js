const Sequelize = require("sequelize");
const userModel = require("../../models/auth/user.model");

const productSchema = {
  brandId: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: {
      model: "brands",
      key: "id",
    },
  },
  categoryId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "categories",
      key: "id",
    },
    validate: {
      notNull: {
        msg: "Category Name cannot be null!",
      },
      notEmpty: {
        msg: "Category Name cannot be empty!",
      },
    },
  },
  tagId: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: {
      model: "tags",
      key: "id",
    },
  },
  unitTypeId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "unittypes",
      key: "id",
    },
  },
  weight: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  sku: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  tax: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  status: {
    type: Sequelize.ENUM,
    values: ["0", "1"],
    allowNull: false,
    defaultValue: "1",
  },
  returnable: {
    type: Sequelize.ENUM,
    values: ["0", "1"],
    allowNull: false,
    defaultValue: "1",
  },

  maximumUnits: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Unit cannot be null!",
      },
      notEmpty: {
        msg: "Unit cannot be empty!",
      },
    },
  },
  isCodAvailable: {
    type: Sequelize.ENUM,
    values: ["0", "1"],
    defaultValue: "0",
    comment: "'0 not available' '1 available' ",
  },
  isReturnAccept: {
    type: Sequelize.ENUM,
    values: ["0", "1"],
    defaultValue: "0",
    comment: "'0 = not accept', '1 = accept'",
  },
  returnInDays: {
    type: Sequelize.INTEGER,
    validate: {
      returnDaysRequiredIfReturnable() {
        if (
          this.isReturnAccept === "1" &&
          (this.returnInDays === null || this.returnInDays === undefined)
        ) {
          throw new Error(
            "returnInDays is required when isReturnAccept is set to '1'"
          );
        }
      },
    },
    comment: "if isReturnAccept is true only than we needed!"
  },

  discountCouponId: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: {
      model: "discountcoupons",
      key: "id",
    },
    comment: "discounted coupons!",
  },
  units: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      notNull: { msg: "Unit cannot be null!" },
      notEmpty: { msg: "Unit cannot be empty!" },
    },
    comment: "Total units in number!",
  },
  warranty: {
    type: Sequelize.INTEGER,
    allowNull: true,
    comment: "warranty in days!",
  },
  lowStockWarning: {
    type: Sequelize.INTEGER,
    allowNull: true
  },
  isDeleted: {
    type: Sequelize.ENUM,
    values: ["0", "1"],
    defaultValue: "0",
    comment: "0 = not Deleted 1 = deleted",
  },
};

module.exports = productSchema;
