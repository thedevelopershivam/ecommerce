const express = require("express");
const categoryController = require("../../controllers/admin/category.controller");
const languageController = require("../../controllers/admin/language.controller");
const brandController = require("../../controllers/admin/brand.controller");
const countryController = require("../../controllers/admin/country.controller");
const currencyController = require("../../controllers/admin/currency.controller");
const seoController = require("../../controllers/admin/seo.controller");
const tagController = require("../../controllers/admin/tag.controller");
const unitTypeController = require("../../controllers/admin/unitType.controller");
const discountController = require("../../controllers/admin/discount.controller");
const bannerController = require("../../controllers/admin/banners.controller");
const productController = require("../../controllers/admin/product.controller");
const productFileController = require("../../controllers/admin/productFile.controller");

const router = express.Router();

const {
  upload,
  imageCompressor,
} = require("../../middlewares/fileUploadMiddleware");

// create a new category
router.post(
  "/category",
  upload.array("file", 1),
  imageCompressor,
  categoryController.post
);
router.get("/category", categoryController.get);
router.get("/category/:id", categoryController.byId);
router.delete("/category/:id", categoryController.delete);
router.patch(
  "/category/:id",
  upload.array("file", 1),
  imageCompressor,
  categoryController.patch
);

// create a new brand
router.post(
  "/brand",
  upload.array("file", 1),
  imageCompressor,
  brandController.post
);
router.get("/brand", brandController.get);
router.get("/brand/:id", brandController.byId);
router.delete("/brand/:id", brandController.delete);
router.patch(
  "/brand/:id",
  upload.array("file", 1),
  imageCompressor,
  brandController.patch
);

// create new language
router.post("/language", languageController.post);
router.get("/language", languageController.get);
router.delete("/language/:id", languageController.delete);
router.get("/language/:id", languageController.byId);
router.patch("/language/:id", languageController.patch);
// create new language end

// country controller
// router.get("/bulk-create", countryController.bulkCreate);
router.post("/country", countryController.post);
router.get("/country", countryController.get);

// currency
router.post("/currency", currencyController.post);
router.get("/currency", currencyController.get);
router.delete("/currency/:id", currencyController.delete);
router.get("/currency/:id", currencyController.byId);
router.patch("/currency/:id", currencyController.patch);

// seo
router.post("/seo", seoController.post);
router.get("/seo", seoController.get);
router.delete("/seo/:id", seoController.delete);
router.get("/seo/:id", seoController.byId);
router.patch("/seo/:id", seoController.patch);

// tags
router.post("/tag", tagController.post);
router.get("/tag", tagController.get);
router.delete("/tag/:id", tagController.delete);
router.get("/tag/:id", tagController.byId);
router.patch("/tag/:id", tagController.patch);

// unitType
router.post("/unit-type", unitTypeController.post);
router.get("/unit-type", unitTypeController.get);
router.delete("/unit-type/:id", unitTypeController.delete);
router.get("/unit-type/:id", unitTypeController.byId);
router.patch("/unit-type/:id", unitTypeController.patch);

// discount and coupons
router.post("/discount", discountController.post);
router.get("/discount", discountController.get);
router.delete("/discount/:id", discountController.delete);
router.get("/discount/:id", discountController.byId);
router.patch("/discount/:id", discountController.patch);
// country controller

// banner
router.post(
  "/banner",
  upload.array("file", 1),
  imageCompressor,
  bannerController.post
);
router.get("/banner", bannerController.get);
router.delete("/banner/:id", bannerController.delete);
router.get("/banner/:id", bannerController.byId);
router.patch(
  "/banner/:id",
  upload.array("file", 1),
  imageCompressor,
  bannerController.patch
);
// Banner

// product
router.post("/product", productController.post);
router.get("/product", productController.get);
// router.delete("/product/:id", productController.delete);
router.get("/product/:id", productController.byId);
router.patch("/product/:id", productController.patch);
//product

//blue file upload
router.post(
  "/product-file",
  upload.array("file", 1),
  imageCompressor,
  productFileController.post
);

router.get("/product-file/:id", productFileController.byId);
router.get("/product-file-by-product/:productId", productFileController.productId);
router.get("/product-file", productFileController.get);

//red product file

module.exports = router;
