// controllers/admin/categoryController.js

const catchAsync = require("../../utils/catchAsync");
const { removeFile } = require("../../helper/removeFile");
const AppError = require("../../utils/appError");
const fileModel = require("../../models/admin/file.model");

async function all(res) {
  const rec = await fileModel.findAll({
    attributes: { exclude: ["createdAt", "updatedAt"] },
  });

  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
}

// Get all categories
exports.get = catchAsync(async (req, res, next) => {
  const lang = req?.params?.lang || "hi";
  return await all(res, lang);
});

// Get category by ID
exports.byId = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);

  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));
  const rec = await fileModel.findByPk(id);

  if (!rec) return next(new AppError("Category not found", 404));

  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// product id
exports.productId = catchAsync(async (req, res, next) => {
  const id = Number(req.params.productId);

  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const rec = await fileModel.findAll({where: { productId: id }});

  if (!rec) return next(new AppError("Category not found", 404));

  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });

});

// Create new category
exports.post = catchAsync(async (req, res, next) => {
  const { productId } = req.body;

  const rec = await fileModel.create({
    productId: productId,
    userId: res?.user?.id,
    realFile: req?.processedImages?.[0]?.originalImagePath || "no file",
    compressFile: req?.processedImages?.[0]?.processedImagePath || "no file",
  });

  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// Delete a category
exports.delete = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const fileData = await fileModel.findByPk(id, {
    attributes: ["realFile", "compressFile"],
  });

  if (!fileData) return next(new AppError("Category not found", 404));

  if (fileData.realFile && fileData.realFile !== "no file") {
    removeFile(fileData.realFile);
    removeFile(fileData.compressFile);
  }

  await fileModel.destroy({ where: { id } });

  const rec = await fileModel.findAll({
    attributes: { exclude: ["createdAt", "updatedAt"] },
  });

  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
});
