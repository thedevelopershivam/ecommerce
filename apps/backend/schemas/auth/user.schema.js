const Sequelize = require("sequelize");

const userSchema = {
  username: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "Username cannot be null!" },
      notEmpty: { msg: "Username cannot be empty!" },
    },
  },
  email: {
    type: Sequelize.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: { msg: "Not a valid email id!" },
      notNull: { msg: "Email cannot be null!" },
      notEmpty: { msg: "Email cannot be empty!" },
    },
  },
  password: {
    type: Sequelize.STRING,
    allowNull: true, // allow null for Google login
    validate: {
      len: {
        args: [6, 100],
        msg: "Password must be at least 6 characters!",
      },
    },
  },
  googleId: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  picture: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  email_verified: {
    type: Sequelize.BOOLEAN,
    allowNull: false,
  },
  mobile: {
    type: Sequelize.BIGINT,
    allowNull: true,
  },
  email_verification_token: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  role: {
    type: Sequelize.ENUM,
    values: ['super_admin', 'admin', 'vendor', 'customer', 'delivery'],
    allowNull: true,
    defaultValue: "customer",
  },
  login_type: {
    type: Sequelize.ENUM("email", "google", "facebook"),
    defaultValue: "email",
  },
};

module.exports = userSchema;
