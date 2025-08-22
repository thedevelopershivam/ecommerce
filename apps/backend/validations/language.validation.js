const yup = require("yup");

exports.languageValidationSchema = yup.object({
  name: yup.string().required(),
  status: yup.string().oneOf(["active", "not active"]).required(),
  code: yup.string().max(10).required(),
});
