const sequelize = require("../../db/database");
const brandSchema = require("../../schemas/admin/brand.schema");
const slugify = require("../../utils/slugify");

const brandModel = sequelize.define("brand", brandSchema, {
  validate: true,
  individualHooks: true,
  hooks: {
    beforeCreate: (brand, options) => {
      if (brand.name) {
        brand.name = brand.name.trim().toLowerCase();
        brand.slug = slugify(brand.slug);
      }
    },
    beforeUpdate: (brand, options) => {
      if (brand.name) {
        brand.name = brand.name.trim().toLowerCase();
        brand.slug = slugify(brand.slug);
      }
    },
  },
  indexes: [
    {
      unique: true,
      fields: ["name"], // composite unique constraint
      where: { deletedAt: null }, // optional soft delete handling
    },
    {
      unique: true,
      fields: ["slug"], // composite unique constraint
      where: { deletedAt: null }, // optional soft delete handling
    },
  ],
});

module.exports = brandModel;
