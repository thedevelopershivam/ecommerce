const categoryModel = require("../models/admin/categoryModel");
const attributeModel = require("../models/admin/attribute.model");
const attributeOptionModel = require("../models/admin/attributeOption.model");
const languageModel = require("../models/admin/language.model");
const userModel = require("../models/auth/user.model");
const brandModel = require("../models/admin/brand.model");
const unitTypeModel = require("../models/admin/unitType.model");
const tagModel = require("../models/admin/tag.model");
const currenciesModel = require("../models/admin/currencies.model");
const productModel = require("../models/admin/product.model");
const productDataByLangModel = require("../models/admin/productDataByLang.model");

// client models
const addressModel = require("../models/client/address.model");
const countryModel = require("../models/admin/country.model");
const discountCouponModel = require("../models/admin/discountCoupon.model");
const seoModel = require("../models/admin/seo.model");
const bannerModel = require("../models/admin/banners.model");
const fileModel = require("../models/admin/file.model");

// =========================================================
// =========================================================
categoryModel.hasMany(categoryModel, {
  as: "subcategories",
  foreignKey: "categoryId",
});
categoryModel.belongsTo(categoryModel, {
  as: "parent",
  foreignKey: "categoryId",
});

languageModel.hasMany(categoryModel, {
  foreignKey: "languageId",
});
categoryModel.belongsTo(languageModel, {
  foreignKey: "languageId",
});
// =========================================================
// =========================================================

languageModel.hasMany(seoModel, {
  foreignKey: "languageId",
});
seoModel.belongsTo(languageModel, {
  foreignKey: "languageId",
});

// =========================================================
// =========================================================
languageModel.hasMany(bannerModel, {
  foreignKey: "languageId",
});
bannerModel.belongsTo(languageModel, {
  foreignKey: "languageId",
});

// pink product model
// pink product model
languageModel.hasMany(productDataByLangModel, {
  foreignKey: "languageId",
});

productDataByLangModel.belongsTo(languageModel, {
  foreignKey: "languageId",
});

productModel.hasMany(productDataByLangModel, {
  foreignKey: "languageId",
});

productDataByLangModel.belongsTo(productModel, {
  foreignKey: "languageId",
});

productDataByLangModel.belongsTo(brandModel);
productModel.hasMany(brandModel);

// category belongs to product
categoryModel.hasMany(productModel);
productModel.belongsTo(categoryModel);

// // discount belongs to product
discountCouponModel.hasMany(productModel, {
  foreignKey: "discountCouponId",
});
productModel.belongsTo(discountCouponModel, {
  foreignKey: "discountCouponId",
});

// // tag belongs to product
tagModel.hasMany(productModel, {
  foreignKey: "discountCouponId",
});
productModel.belongsTo(tagModel, {
  foreignKey: "discountCouponId",
});

// // tag belongs to product
unitTypeModel.hasMany(productModel, {
  foreignKey: "discountCouponId",
});

productModel.belongsTo(unitTypeModel, {
  foreignKey: "discountCouponId",
});

// // file model to product
fileModel.hasMany(productModel, {
  foreignKey: "discountCouponId",
});

productModel.belongsTo(fileModel, {
  foreignKey: "discountCouponId",
});

// pink product model 
// pink product model 
