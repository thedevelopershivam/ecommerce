const sequelize = require("../../db/database");
const languageSchema = require("../../schemas/admin/language.schema");

const languageModel = sequelize.define("languages", languageSchema, {
  timestamps: false
});


module.exports = languageModel;