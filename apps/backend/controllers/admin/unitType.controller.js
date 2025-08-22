
const unitTypeModel = require("../../models/admin/unitType.model");
const catchAsync = require("../../utils/catchAsync");

async function all(res) {
  const rec = await unitTypeModel.findAll();
  return res.status(200).json({
    status: "success",
    count: rec?.length,
    data: rec,
  });
}

// search data by id
exports.byId = catchAsync(async (req, res, next) => {

  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  const rec = await unitTypeModel.findByPk(id);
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
  const { name } = req.body;
  const rec = await unitTypeModel.create({
    name,
    userId: res?.user?.id,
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
  await unitTypeModel.destroy({ where: { id: id } });
  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});

exports.patch = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  await unitTypeModel.update(
    {
      name,
      userId: res?.user?.id,
    },
    { where: { id: id }, individualHooks: true }
  );

  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});
