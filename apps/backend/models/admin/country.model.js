const sequelize = require("../../db/database");
const countrySchema = require("../../schemas/admin/country.schema");
const slugify = require("../../utils/slugify");

const countryModel = sequelize.define("country", countrySchema, {
  timestamps: false,
  hooks: {
    beforeCreate: (country, options) => {
      if (country.country) {
        country.country = country.country.trim().toLowerCase();
        country.slug = slugify(country.country);
      }
    },
    beforeUpdate: (country, options) => {
      if (country.country) {
        country.country = country.country.trim().toLowerCase();
        country.slug = slugify(country.country);
      }
    },
  },
  indexes: [
    {
      unique: true,
      fields: ["country"], // composite unique constraint
      where: { deletedAt: null }, // optional soft delete handling
    },
  ],
});

module.exports = countryModel;
