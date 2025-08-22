const Sequelize = require('sequelize');

const bannerSchema = {
  realFile: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: "Banner cannot be empty!" },
      notNull: { msg: "Banner cannot be null!" },
    },
  },
  compressFile: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  caption: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: "Caption cannot be empty!" },
      notNull: { msg: "Caption cannot be null!" },
    },
  },
  languageId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "languages",
      key: "id",
    }
  },
  url: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: "url cannot be empty!" },
      notNull: { msg: "url cannot be null!" },
      isUrl: { msg: "URL must be a valid URL!" },
    },
  },
  pageName: {
    type: Sequelize.ENUM,
    values: ["home-slider", "home", "category", "product-details", "brand", "blog", "other"],
    allowNull: false
  },
};

module.exports = bannerSchema;