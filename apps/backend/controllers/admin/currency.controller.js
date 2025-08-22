const currencyModel = require("../../models/admin/currencies.model");
const catchAsync = require("../../utils/catchAsync");

async function all(res) {
  const rec = await currencyModel.findAll();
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

  const rec = await currencyModel.findByPk(id);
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
  const { name, symbol, code } = req.body;
  const rec = await currencyModel.create({
    name,
    symbol,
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
  await currencyModel.destroy({ where: { id: id } });


  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});

// update brand
exports.patch = catchAsync(async (req, res, next) => {
  const { name, symbol, code } = req.body;
  const id = Number(req.params.id);
  if (isNaN(id)) return next(new AppError("Invalid category ID", 400));

  await currencyModel.update(
    {
      name,
      symbol,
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
