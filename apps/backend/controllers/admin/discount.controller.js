const discountModel = require("../../models/admin/discountCoupon.model");
const catchAsync = require("../../utils/catchAsync");

async function all(res) {
  const rec = await discountModel.findAll();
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

  const rec = await discountModel.findByPk(id);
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
  const { name, discountType, discount, startDate, endDate, languageId } = req.body;
  const rec = await discountModel.create({
    name,
    discountType,
    discount,
    startDate,
    endDate,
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
  await discountModel.destroy({ where: { id: id } });
  const rec = await all(res);
  return res.status(201).json({
    status: "success",
    data: rec,
  });
});

exports.patch = catchAsync(async (req, res, next) => {
  const id = Number(req.params.id);
  const { name, discountType, discount, startDate, endDate, languageId } =
    req.body;

  await discountModel.update(
    {
      name,
      discountType,
      discount,
      startDate,
      endDate,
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
