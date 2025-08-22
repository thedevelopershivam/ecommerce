
const tagModel = require("../../models/admin/tag.model");
const catchAsync = require("../../utils/catchAsync");

async function all(res) {
  const rec = await tagModel.findAll();
  return res.status(200).json({
    status: "success",
    count: rec?.length,
    data: rec,
  });
}

// search data by id
exports.byId = catchAsync(async (req, res, next) => {
  console.log({ category: res.user });

  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const rec = await tagModel.findByPk(id);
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
  const rec = await tagModel.create({
    name,
    languageId,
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
  await tagModel.destroy({ where: { id: id } });
  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});

exports.patch = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  const { name, languageId } = req.body;

  await tagModel.update(
    {
      name,
      languageId,
    },
    { where: { id: id }, individualHooks: true }
  );

  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});
