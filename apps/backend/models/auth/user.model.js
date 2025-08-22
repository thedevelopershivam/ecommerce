const sequelize = require("../../db/database");
const userSchema = require("../../schemas/auth/user.schema");
const bcrypt = require("bcryptjs");

const userModel = sequelize.define("users", userSchema, {
  indexes: [
    {
      unique: true,
      fields: ["email"],
      where: { deletedAt: null },
    },
  ],
  hooks: {
    beforeCreate: async function (user) {
      const salt = await bcrypt.genSalt(12);
      user.password = await bcrypt.hash(user.password, salt);
      if (user.email) {
        user.email = user.email.toLowerCase();
      }
      if (user.username) {
        user.username = user.username.toLowerCase();
      }
    },
    beforeUpdate: async function (user) {
      const salt = await bcrypt.genSalt(12);
      user.password = await bcrypt.hash(user.password, salt);

      if (user.email) {
        user.email = user.email.toLowerCase();
      }
      if (user.username) {
        user.username = user.username.toLowerCase();
      }
    },
  },
});

module.exports = userModel;