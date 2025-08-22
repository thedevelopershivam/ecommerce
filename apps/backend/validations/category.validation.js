const yup = require("yup");

exports.categoryValidationSchema = yup.object().shape({
  name: yup.string().required(),
  description: yup.string().required(),
  languageId: yup.number().required(),
  status: yup
    .string()
    .oneOf(["active", "not active"])
    .required(),
});
