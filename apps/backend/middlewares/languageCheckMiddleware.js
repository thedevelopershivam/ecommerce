// middlewares/languageCheck.js
const languageModel = require("../models/admin/language.model");

const languageCache = {}; // Cache format: { code: {id, name, code} }

const languageCheck = async (req, res, next) => {
  try {
    const langCode = req.query.lang || "en";

    // 1. Return cached if exists
    if (languageCache[langCode]) {
      req.language = languageCache[langCode];
      return next();
    }

    // 2. Fetch from DB
    const language = await languageModel.findOne({
      where: { code: langCode, status: "active" },
      attributes: ["id", "name", "code"],
      raw: true,
    });

    if (language) {
      // Found in DB → cache & attach
      languageCache[langCode] = language;
      req.language = language;
      return next();
    }

    // 3. Fallback to English (id=1)
    const fallback = { id: 1, name: "english", code: "en" };
    languageCache[langCode] = fallback;
    req.language = fallback;
    return next();
  } catch (err) {
    return next(err); // Let error handler middleware catch it
  }
};

module.exports = languageCheck;
