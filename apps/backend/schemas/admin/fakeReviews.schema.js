const Sequelize = require("sequelize");

const reviewSchema = {
  name: {
    rating: Sequelize.DOUBLE,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
  },

  name: {
    type: Sequelize.STRING,
    allowNull: false,
  },

  comment: {
    type: Sequelize.STRING(10),
    allowNull: false,
  },

};







module.exports = reviewSchema;
