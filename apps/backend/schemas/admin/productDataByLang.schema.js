const Sequelize = require("sequelize");
const productDataByLang = {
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
  slug: {
    type: Sequelize.STRING(1000),
    allowNull: false,
  },
  productName: {
    type: Sequelize.STRING(1000),
    allowNull: false,
    validate: {
      notNull: {
        msg: "Product Name cannot be null!",
      },
      notEmpty: {
        msg: "Product Name cannot be empty!",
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
  currencyId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "currencies",
      key: "id",
    },
    default: "1",
    validate: {
      notNull: {
        msg: "Currency ID cannot be null!",
      },
      notEmpty: {
        msg: "Currency ID cannot be empty!",
      },
    },
  },
  buyingPrice: {
    type: Sequelize.DOUBLE(10, 2),
    allowNull: true,
    validate: {
      isDecimal: {
        msg: "Buying price must be a decimal value",
      },
    },
  },
  sellingPrice: {
    type: Sequelize.DOUBLE,
    allowNull: true,
    validate: {
      isDecimal: {
        msg: "Buying price must be a decimal value",
      },
    },
  },
};

module.exports = productDataByLang;
