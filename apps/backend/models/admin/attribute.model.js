const sequelize = require("../../db/database");
const attributeSchema = require("../../schemas/admin/attributes.schema");

const attributeModel = sequelize.define("attributes", attributeSchema, {
  indexes: [
    {
      unique: true,
      fields: ["name"],
      where: { deletedAt: null },
    },
  ],
  timestamps: false,
});

module.exports = attributeModel;
