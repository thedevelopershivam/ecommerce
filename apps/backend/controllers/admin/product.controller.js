const sequelize = require("../../db/database");
const brandModel = require("../../models/admin/brand.model");
const categoryModel = require("../../models/admin/categoryModel");
const discountCouponModel = require("../../models/admin/discountCoupon.model");
const fileModel = require("../../models/admin/file.model");
const languageModel = require("../../models/admin/language.model");
const productModel = require("../../models/admin/product.model");
const productDataByLangModel = require("../../models/admin/productDataByLang.model");
const tagModel = require("../../models/admin/tag.model");
const unitTypeModel = require("../../models/admin/unitType.model");
const catchAsync = require("../../utils/catchAsync");

async function all(res, language) {
  const rec = await productDataByLangModel.findAll({
    include: [
      {
        model: productModel,
        attributes: [
          "id",
          "returnable",
          "status",
          "units",
          "warranty",
          "lowStockWarning",
        ],
        where: { isDeleted: "0" },
        include: [
          {
            model: categoryModel,
            attributes: ["id", "name", "compressFile", "status"],
            include: [
              {
                model: categoryModel,
                as: "subcategories",
                attributes: ["id", "name", "compressFile", "status"],
              },
            ],
          },
          {
            model: brandModel,
            attributes: ["id", "name"],
          },
          {
            model: discountCouponModel,
            attributes: ["id", "name"],
          },
          {
            model: tagModel,
            attributes: ["id", "name"],
          },
          {
            model: unitTypeModel,
            attributes: ["id", "name"],
          },
          {
            model: fileModel,
            attributes: ["id", "compressFile"],
          },
        ],
      },
      {
        model: languageModel,
        attributes: ["id", "name", "code"],
        where: { id: language },
      },
    ],
  });
  return res.status(200).json({
    status: "success",
    count: rec.length,
    data: rec,
  });
}

exports.get = catchAsync(async (req, res, next) => {
  const language = req.language;
  return await all(res, language.id);
});

exports.post = catchAsync(async (req, res, next) => {
  const body = req.body;

  const rec = await productModel.create({
    brandId: body?.brandId,
    categoryId: body?.categoryId,
    tagId: body?.tagId,
    unitTypeId: body?.unitTypeId,
    weight: body?.weight,
    sku: body?.sku,
    tax: body?.tax,
    status: body?.status,
    returnable: body?.returnable,
    discountCouponId: body?.discountCouponId,
    units: body?.units,
    maximumUnits: body?.maximumUnits,
    isCodAvailable: body?.isCodAvailable,
    lowStockWarning: body?.lowStockWarning,
    isDeleted: 0,
    warranty: body?.warranty,
    isReturnAccept: body?.isReturnAccept,
    returnIdDays: body?.returnIdDays,
  });

  const recData = await productDataByLangModel.create({
    productId: rec?.id,
    languageId: body?.languageId,
    productName: body?.productName,
    slug: body?.productName,
    description: body?.description,
    currencyId: body?.currencyId,
    buyingPrice: body?.buyingPrice,
    sellingPrice: body?.sellingPrice,
  });

  if (recData) {
    await all(res, req.language.id);
  } else {
    return next(new AppError("Product data creation failed", 500));
  }
});

// exports.delete = catchAsync(async (req, res, next) => {
//   const { productId, languageId } = req.params;
//   const transaction = await sequelize.transaction();

//   // 1️⃣ Delete productDataByLang entry for that language
//   await productDataByLangModel.destroy({
//     where: { productId, languageId },
//     transaction,
//   });

//   // 2️⃣ Delete SEO entry for that language
//   await seoModel.destroy({
//     where: { productId, languageId },
//     transaction,
//   });

//   // 3️⃣ Check if any translations left
//   const remainingLangs = await productDataByLangModel.count({
//     where: { productId },
//     transaction,
//   });

//   if (remainingLangs === 0) {
//     // No more translations → delete productData and files
//     const product = await productModel.findByPk(productId, { transaction });

//     if (product) {
//       // delete attached file if exists
//       if (product.filePath) {
//         await removeFile(product.filePath);
//       }

//       await product.destroy({ transaction });
//     }
//   }

//   await transaction.commit();
//   res.json({ status: "success", message: "Deleted successfully" });
// })

exports.patch = catchAsync(async (req, res, next) => {
  const body = req.body;
  const id = Number(req.params.id);

  const rec = await productModel.update(
    {
      brandId: body?.brandId,
      categoryId: body?.categoryId,
      tagId: body?.tagId,
      unitTypeId: body?.unitTypeId,
      weight: body?.weight,
      sku: body?.sku,
      tax: body?.tax,
      status: body?.status,
      returnable: body?.returnable,
      discountCouponId: body?.discountCouponId,
      units: body?.units,
      maximumUnits: body?.maximumUnits,
      isCodAvailable: body?.isCodAvailable,
      lowStockWarning: body?.lowStockWarning,
      isDeleted: 0,
      warranty: body?.warranty,
      isReturnAccept: body?.isReturnAccept,
      returnIdDays: body?.returnIdDays,
    },
    { where: { id: id }, individualHooks: true }
  );

  const recData = await productDataByLangModel.update(
    {
      productId: rec?.id,
      languageId: body?.languageId,
      productName: body?.productName,
      slug: body?.productName,
      description: body?.description,
      currencyId: body?.currencyId,
      buyingPrice: body?.buyingPrice,
      sellingPrice: body?.sellingPrice,
    },
    { where: { productId: id }, individualHooks: true }
  );

  if (recData) {
    await all(res, req.language.id);
  } else {
    return next(new AppError("Product data creation failed", 500));
  }
});

exports.byId = catchAsync(async (req, res, next) => {
  const language = req.language?.id || 1; // Default to language ID 1 if not provided
  const id = Number(req.params.id);

  const rec = await productDataByLangModel.findByPk(id,
    {
      include: [
        {
          model: productModel,
          attributes: [
            "id",
            "returnable",
            "status",
            "units",
            "warranty",
            "lowStockWarning",
          ],
          where: { isDeleted: "0" },
          include: [
            {
              model: categoryModel,
              attributes: ["id", "name", "compressFile", "status"],
              include: [
                {
                  model: categoryModel,
                  as: "subcategories",
                  attributes: ["id", "name", "compressFile", "status"],
                },
              ],
            },
            {
              model: brandModel,
              attributes: ["id", "name"],
            },
            {
              model: discountCouponModel,
              attributes: ["id", "name"],
            },
            {
              model: tagModel,
              attributes: ["id", "name"],
            },
            {
              model: unitTypeModel,
              attributes: ["id", "name"],
            },
            {
              model: fileModel,
              attributes: ["id", "compressFile"],
            },
          ],
        },
        {
          model: languageModel,
          attributes: ["id", "name", "code"],
          where: { id: language },
        },
      ],
    }
  );
  return res.status(200).json({
    status: "success",
    data: rec,
  });
});
