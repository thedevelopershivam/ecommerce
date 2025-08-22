const  Sequelize  = require("sequelize");
const attributeModel = require("../../models/admin/attribute.model");

const attributesOptionsSchema = {
    attributeId:{
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
            model: "attributes",
            key: "id",
        },
        validate: {
            notNull: {
                msg: "Attribute cannot be null",
            },
            notEmpty: {
                msg: "Attribute cannot be empty",
            },
        },
    },
    value: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notNull: {
                msg: "Value cannot be null",
            },
            notEmpty: {
                msg: "Value cannot be empty",
            },
        },
    },
}


module.exports = attributesOptionsSchema;
