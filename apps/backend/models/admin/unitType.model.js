const sequelize = require("../../db/database");
const unitTypeSchema = require("../../schemas/admin/unitType.schema");
const slugify = require("../../utils/slugify");

const unitTypeModel = sequelize.define("unitTypes", unitTypeSchema, {
  indexes: [
    {
      unique: true,
      fields: ["name"],
      where: { deletedAt: null },
    },
  ],
  timestamps: false
});

module.exports = unitTypeModel;
