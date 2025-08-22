const sequelize = require("../../db/database");
const seoSchema = require("../../schemas/admin/seo.schema");

const seoModel = sequelize.define("seo", seoSchema, {
  indexes: [
    {
      unique: true,
      fields: ["productId", "languageId"],
      where: { deletedAt: null },
    },
  ],
});

module.exports = seoModel;
