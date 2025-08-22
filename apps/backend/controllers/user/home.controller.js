const moment = require("moment/moment");
const bannerModel = require("../../models/admin/banners.model");
const categoryModel = require("../../models/admin/categoryModel");
const catchAsync = require("../../utils/catchAsync");
const { Sequelize } = require("sequelize");

exports.homeScreen = catchAsync(async (req, res) => {
  // This is the home screen controller
  const languageId = req.language.id;

  const slider = await bannerModel.findAll({
    where: { pageName: "home-slider" },
  });
  const dailySeed = moment().format("YYYYMMDD");

  const categories = await categoryModel.findAll({
    where: { languageId: languageId, status: "active" },
    limit: 15,
    order: Sequelize.literal(`RAND(${dailySeed})`),
    attributes: ["id", "name", "slug", "compressFile"],
    include: [
      {
        model: categoryModel,
        as: "subcategories",
        attributes: ["id", "name", "slug", "compressFile"],
      },
    ],
  });

  res.status(200).json({
    status: "success",
    sliderCount: slider.length,
    categoriesCount: categories.length,
    slider: slider,
    categories: categories,
  });
});
