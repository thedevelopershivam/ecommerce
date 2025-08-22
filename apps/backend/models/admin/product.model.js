const sequelize = require("../../db/database");
const productSchema = require("../../schemas/admin/productSchema");
const slugify = require("../../utils/slugify");

const productModel = sequelize.define("products", productSchema);

module.exports = productModel;