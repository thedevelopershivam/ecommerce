const sequelize = require("../../db/database");
const categorySchema = require("../../schemas/admin/categorySchema");
const slugify = require("../../utils/slugify");

const categoryModel = sequelize.define("categories", categorySchema, {
  hooks: {
    beforeCreate: (category, options) => {
      if (category.name) {
        category.name = category.name.trim().toLowerCase();
        category.shortDescription = category.shortDescription.trim();
        category.slug = slugify(category.name);
      }
    },
    beforeUpdate: (category, options) => {
      if (category.name) {
        category.name = category.name.trim().toLowerCase();
        category.shortDescription = category.shortDescription.trim();
        category.slug = slugify(category.name);
      }
    },
  },
  indexes: [
    {
      unique: true,
      fields: ["name", "categoryId"], // composite unique constraint
      where: { deletedAt: null }, // optional soft delete handling
    },
    {
      unique: true,
      fields: ["slug"],
      where: { deletedAt: null },
    },
  ],
});

module.exports = categoryModel;
