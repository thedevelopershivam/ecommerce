const Sequelize = require("sequelize");

const address = {
  fullName: {
    type: Sequelize.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: "Full name can't be empty!" },
    },
  },
  line1: {
    type: Sequelize.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: "Address Line 1 can't be empty!" },
    },
  },
  line2: {
    type: Sequelize.STRING(100),
    allowNull: true, // ✅ Should be optional
  },
  landmark: {
    type: Sequelize.STRING(100),
    allowNull: true,
  },
  city: {
    type: Sequelize.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: "City can't be empty!" },
    },
  },
  pincode: {
    type: Sequelize.STRING(10), // ✅ Use STRING to allow leading zeros
    allowNull: false,
    validate: {
      notEmpty: { msg: "Pin code can't be empty!" },
    },
  },
  state: {
    type: Sequelize.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: "State can't be empty!" },
    },
  },
  mobile: {
    type: Sequelize.STRING(15),
    allowNull: false,
    validate: {
      notEmpty: { msg: "Mobile number can't be empty!" },
      isNumeric: { msg: "Mobile number must be numeric!" },
      len: {
        args: [10, 15],
        msg: "Mobile number must be between 10 to 15 digits",
      },
    },
  },

  countryId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      isInt: { msg: "Country ID must be an integer!" },
      notEmpty: { msg: "Country ID can't be empty!" },
    },
  },

  userId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "users",
      key: "id",
    },
  },
};

module.exports = address;
