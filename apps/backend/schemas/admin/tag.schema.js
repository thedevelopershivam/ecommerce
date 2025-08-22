const Sequelize = require("sequelize");

const tagSchema = {
  name: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Tag cannot be null",
      },
      notEmpty: {
        msg: "Tag cannot be empty",
      },
    },
  },
  languageId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "languages",
      key: "id",
    },
    validate: {
      notNull: {
        msg: "Language ID cannot be null!",
      },
      notEmpty: {
        msg: "Language ID cannot be empty!",
      },
    },
  }
};

module.exports = tagSchema;
