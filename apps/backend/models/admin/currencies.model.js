const sequelize = require("../../db/database");
const currencySchema = require("../../schemas/admin/currency.schema");

const currencyModel = sequelize.define("currencies", currencySchema, {
  indexes: [
    {
      unique: true,
      fields: ["name"],
      where: { deletedAt: null },
    },
  ],
  timestamps: false,
});

module.exports = currencyModel;
