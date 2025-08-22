const sequelize = require("../../db/database");
const discountCouponSchema = require("../../schemas/admin/discountAndCoupon.schema");

const discountCouponModel = sequelize.define(
  "discountcoupons",
  discountCouponSchema,
  {
    indexes: [
      {
        unique: true,
        fields: ["name"],
        where: { deletedAt: null },
      },
    ],
    // validate: {
    //   endDateAfterStartDate() {
    //     if (this.startDate && this.endDate && this.endDate < this.startDate) {
    //       throw new Error(
    //         "End date must be greater than or equal to start date"
    //       );
    //     }
    //   },
    // },
  }
);

module.exports = discountCouponModel;
