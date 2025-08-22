const sequelize = require("../../db/database");
const bannerSchema = require("../../schemas/admin/banners.schema");


const bannerModel = sequelize.define("Banner", bannerSchema);

module.exports = bannerModel;
