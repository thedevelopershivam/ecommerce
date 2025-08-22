// controllers/admin/categoryController.js

const catchAsync = require("../../utils/catchAsync");
const AppError = require("../../utils/appError");
const seo = require("../../models/admin/seo.model");
const languageModel = require("../../models/admin/language.model");

async function all(res) {
  const rec = await seo.findAll({
    attributes: { exclude: ["createdAt", "updatedAt"] },
    include: [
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
  return all(res);
});

// Get category by ID
exports.byId = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);

  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const rec = await seo.findByPk(id);
  if (!rec) return next(new AppError("Category not found", 404));
  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// Create new category
exports.post = catchAsync(async (req, res, next) => {
  const { title, description, keywords, languageId, seoFor, productId } =
    req.body;

  const rec = await seo.create({
    title,
    description,
    keywords,
    languageId,
    seoFor,
    productId,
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
    title,
    description,
    keywords,
    languageId,
    seoFor,
    productId,
  } = req.body;

  const rec = await seo.update(
    {
      title,
      description,
      keywords,
      languageId,
      seoFor,
      productId,
    },
    { where: { id: id }, individualHooks: true }
  );

  return res.status(200).json({
    status: "success",
    data: rec,
  });
});

// Delete a category
exports.delete = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  await seo.destroy({ where: { id } });
  const rec = await all(res)
  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
});
