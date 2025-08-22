const { removeFile } = require("../../helper/removeFile");
const bannerModel = require("../../models/admin/banners.model");
const languageModel = require("../../models/admin/language.model");
const AppError = require("../../utils/appError");
const catchAsync = require("../../utils/catchAsync");

// Helper: Send all banners
const sendAllBanners = async (res, languageCode = "en") => {
  const rec = await bannerModel.findAll({
    include: [
      {
        model: languageModel,
        attribute: ["id", "name", "code"],
        where: { status: "active", code: languageCode },
      },
    ],
  });
  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
};

// Get by ID
exports.byId = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid banner ID", 400));

  const rec = await bannerModel.findAll({ where: { productId: id } });
  if (!rec) {
    return res.status(200).json({
      status: "success",
      data: "No record found!",
    });
  }

  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// Create new banner
exports.post = catchAsync(async (req, res) => {
  const { caption, languageId, pageName, url } = req.body;

  const rec = await bannerModel.create({
    caption,
    languageId,
    pageName: pageName || "home-slider",
    url: url || "https://rishikeshcart.com",
    realFile: req?.processedImages?.[0]?.originalImagePath || "no file",
    compressFile: req?.processedImages?.[0]?.processedImagePath || "no file",
  });

  res.status(201).json({
    status: "success",
    data: rec,
  });
});

// Get all banners
exports.get = catchAsync(async (req, res) => {
  const languageCode = req.query.languageCode || "en";
  await sendAllBanners(res, languageCode);
});

// Delete banner
exports.delete = catchAsync(async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid banner ID", 400));

  const existing = await bannerModel.findByPk(id);
  if (!existing) {
    return res.status(404).json({
      status: "fail",
      message: "Banner not found",
    });
  }

  // Remove old files
  if (existing.realFile && existing.realFile !== "no file")
    removeFile(existing.realFile);
  if (existing.compressFile && existing.compressFile !== "no file")
    removeFile(existing.compressFile);

  await bannerModel.destroy({ where: { id } });

  await sendAllBanners(res);
});

// Update banner
exports.patch = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid banner ID", 400));

  const existing = await bannerModel.findByPk(id);
  if (!existing) return next(new AppError("Banner not found", 404));

  const { caption, languageId, pageName, url } = req.body;
  let updatedData = { caption, languageId, pageName, url };

  // If new files uploaded → replace + remove old
  if (req?.processedImages?.length > 0) {
    if (existing.realFile && existing.realFile !== "no file")
      removeFile(existing.realFile);
    if (existing.compressFile && existing.compressFile !== "no file")
      removeFile(existing.compressFile);

    updatedData.realFile = req.processedImages[0].originalImagePath;
    updatedData.compressFile = req.processedImages[0].processedImagePath;
  }

  await bannerModel.update(updatedData, {
    where: { id },
    individualHooks: true,
  });

  await sendAllBanners(res);
});
