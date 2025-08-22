const sequelize = require("../../db/database");
const productDataByLangSchema = require("../../schemas/admin/productDataByLang.schema");
const slugify = require("../../utils/slugify");

const productDataByLang = sequelize.define(
  "productData",
  productDataByLangSchema,
  {
    hooks: {
      beforeCreate: (product, options) => {
        if (product.productName) {
          product.title = product.productName.trim().toLowerCase();
          product.slug = slugify(product.productName);
        }
      },
      beforeUpdate: (product, options) => {
        if (product.productName) {
          product.productName = product.productName.trim().toLowerCase();
          product.slug = slugify(product.productName);
        }
      },
    },

    indexes: [
      {
        unique: true,
        fields: ["productId", "languageId", "slug"],
      },
    ],
  }
);


module.exports = productDataByLang;