const sequelize = require("../../db/database");
const addressSchema = require("../../schemas/client/address.schema");

const addressModel = sequelize.define("address", addressSchema);

module.exports = addressModel;