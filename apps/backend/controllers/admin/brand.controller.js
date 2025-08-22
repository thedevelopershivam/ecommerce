const sequelize = require("../../db/database");
const brandModel = require("../../models/admin/brand.model");
const catchAsync = require("../../utils/catchAsync");

async function all(res) {
  const rec = await brandModel.findAll();
  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
}

// search data by id
exports.byId = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const rec = await brandModel.findByPk(id);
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

// create new language
exports.post = catchAsync(async (req, res, next) => {
  const { name, languageId } = req.body;
  const rec = await brandModel.create({
    name,
    languageId,
    slug: name,
    userId: res?.user?.id,
    realFile: req?.processedImages?.[0]?.originalImagePath || "no file",
    compressFile: req?.processedImages?.[0]?.processedImagePath || "no file",
  });

  res.status(201).json({
    status: "success",
    data: rec,
  });
});

// find all languages
exports.get = catchAsync(async (req, res, next) => {
  await all(res);
});

exports.delete = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  await brandModel.destroy({ where: { id: id } });
  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});

// update brand
exports.patch = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));
  const {
    name,
    oldReal,
    oldCompress,
  } = req.body;

  const existing = await brandModel.findByPk(id);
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
  

  await brandModel.update(
    {
      name,
      slug: name,
      userId: res?.user?.id,
      realFile: req?.processedImages?.[0]?.originalImagePath || "no file",
      compressFile: req?.processedImages?.[0]?.processedImagePath || "no file",
    },
    { where: { id: id }, individualHooks: true }
  );

  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});
