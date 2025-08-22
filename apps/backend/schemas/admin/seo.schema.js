const Sequelize = require("sequelize");
const productModel = require("../../models/admin/product.model");

const seoSchema = {
  title: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Title cannot be null",
      },
      notEmpty: {
        msg: "Title cannot be empty",
      },
    },
  },
  productId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "products",
      key: "id",
    },
  },
  languageId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "languages",
      key: "id",
    },
  },
  compressFile: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  seoFor: {
    type: Sequelize.ENUM("product", "blog", "category"),
    allowNull: false,
    validate: {
      notNull: {
        msg: "SEO type cannot be null",
      },
      isIn: {
        args: [["product", "blog", "category"]],
        msg: "SEO type must be one of 'product', 'category', or 'brand'",
      },
    },
  },

  description: {
    type: Sequelize.TEXT,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Description cannot be null",
      },
      notEmpty: {
        msg: "Description cannot be empty",
      },
    },
  },
  keywords: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Keywords cannot be null",
      },
      notEmpty: {
        msg: "Keywords cannot be empty",
      },
    },
  },
};

module.exports = seoSchema;
