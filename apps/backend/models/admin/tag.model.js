const sequelize = require("../../db/database");
const tagSchema = require("../../schemas/admin/tag.schema");

const tagModel = sequelize.define("tag", tagSchema, {
  indexes: [
    {
      unique: true,
      fields: ["name"],
      where: { deletedAt: null },
    },
  ],
  timestamps: false,
});

module.exports = tagModel;
