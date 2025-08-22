const sequelize = require("../../db/database");
const languageModel = require("../../models/admin/language.model");
const catchAsync = require("../../utils/catchAsync");

async function all(res) {
  const rec = await languageModel.findAll();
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

  const rec = await languageModel.findByPk(id);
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
  const { name, status, code } = req.body;
  const rec = await languageModel.create({
    name,
    status,
    code,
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
  await languageModel.destroy({ where: { id: id } });
  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});

exports.patch = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  const { name, status, code } = req.body;

  await languageModel.update(
    {
      name,
      status,
      code,
    },
    { where: { id: id }, individualHooks: true }
  );

  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});
