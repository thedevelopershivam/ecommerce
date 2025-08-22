const sequelize = require("../../db/database");
const attributeOptionSchema = require("../../schemas/admin/attributesOptions.schema");


const attributeOptionModel = sequelize.define(
  "attributeOptions",
  attributeOptionSchema,
  {
    indexes: [
      {
        unique: true,
        fields: ["attributeId", "value"],
        where: { deletedAt: null },
      },
    ],
    timestamps: false,
  }
);

module.exports = attributeOptionModel;
