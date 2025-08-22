// controllers/admin/categoryController.js

const catchAsync = require("../../utils/catchAsync");
const { removeFile } = require("../../helper/removeFile");
const AppError = require("../../utils/appError");

const categoryModel = require("../../models/admin/categoryModel");
const languageModel = require("../../models/admin/language.model");


async function all( res)
{
  const rec = await categoryModel.findAll({
    attributes: { exclude: ["createdAt", "updatedAt", "realFile"] },
    include: [
      {
        model: categoryModel,
        as: "subcategories",
        attributes: { exclude: ["createdAt", "updatedAt", "realFile"] },
      },
      {
        model: languageModel,
        attributes: ["name", "code"],
      },
    ],
  });

  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
}


// Get all categories
exports.get = catchAsync(async (req, res, next) => {
  const lang = req?.params?.lang || "en";
  return all(res, lang);
});

// Get category by ID
exports.byId = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);

  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const rec = await categoryModel.findByPk(id);
  if (!rec) return next(new AppError("Category not found", 404));

  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// Create new category
exports.post = catchAsync(async (req, res, next) => {
  const { name, id, status, languageId, description } = req.body;

  console.table({ name, id, status, languageId, description });

  const rec = await categoryModel.create({
    name,
    slug: name,
    status: status,
    shortDescription: description,
    categoryId: id || null,
    languageId: languageId,
    userId: res?.user?.id,
    realFile: req?.processedImages?.[0]?.originalImagePath || "no file",
    compressFile: req?.processedImages?.[0]?.processedImagePath || "no file",
  });

  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// Update existing category
exports.patch = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const {
    name,
    status,
    oldReal,
    oldCompress,
    categoryId,
    description,
    languageId,
  } = req.body;

  const existing = await categoryModel.findByPk(id);
  if (!existing) return next(new AppError("Category not found", 404));

  if (
    req.files?.length > 0 &&
    oldReal &&
    oldCompress &&
    oldReal !== "no file"
  ) {
    removeFile(oldReal);
    removeFile(oldCompress);
  }

  const rec = await categoryModel.update(
    {
      name,
      slug: name,
      status: status,
      shortDescription: description,
      categoryId: categoryId || null,
      languageId: languageId,
      userId: res?.user?.id,
      realFile: req?.processedImages?.[0]?.originalImagePath || oldReal,
      compressFile:
        req?.processedImages?.[0]?.processedImagePath || oldCompress,
    },
    { where: { id: id }, individualHooks: true }
  );

  console.log({ id, rec });

  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// Delete a category
exports.delete = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const fileData = await categoryModel.findByPk(id, {
    attributes: ["realFile", "compressFile"],
  });

  if (!fileData) return next(new AppError("Category not found", 404));

  if (fileData.realFile && fileData.realFile !== "no file") {
    removeFile(fileData.realFile);
    removeFile(fileData.compressFile);
  }

  await categoryModel.destroy({ where: { id } });

  const rec = await categoryModel.findAll({
    attributes: { exclude: ["createdAt", "updatedAt"] },
  });

  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
});
