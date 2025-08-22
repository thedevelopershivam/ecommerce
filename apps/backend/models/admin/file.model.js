const sequelize = require("../../db/database");
const fileSchema = require("../../schemas/admin/file.schema");


const fileModel = sequelize.define("files", fileSchema, {
  timeStamps: false,
});

module.exports = fileModel;

