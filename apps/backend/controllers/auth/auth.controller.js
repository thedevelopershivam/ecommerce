// controllers/auth/auth.controller.js

const catchAsync = require("../../utils/catchAsync");
const { removeFile } = require("../../helper/removeFile");
const AppError = require("../../utils/appError");
const userModel = require("../../models/auth/user.model");
const sequelize = require("../../db/database");
const bcrypt = require("bcryptjs");
const signToken = require("../../utils/signInToken");
const { sendEmail } = require("../../helper/sendMail");
const { Op, literal } = require("sequelize");

const generateSixDigitRandomNumber = () =>
  Math.floor(100000 + Math.random() * 900000);

// Handle Forgot Password
async function forPassword(res, emailId, next) {
  const randomNumber = generateSixDigitRandomNumber();
  const isUser = await userModel.findOne({ where: { email: emailId } });

  if (!isUser) return next(new AppError("This is not a valid email ID!", 404));

  const updatePassword = await userModel.update(
    { email_verification_token: randomNumber },
    { where: { email: isUser.email } }
  );
  sendEmail(
    emailId,
    "OTP pls do not disclose with anyone!",
    "OTPtemplates",
    { otp: randomNumber }
  );

  return res.status(200).json({
    status: "success",
    message: "Please check your email we just sent the OTP!",
  });
}

// Send token with cookie
const createSendToken = (user, statusCode, res) => {
  const token = signToken(user.id);
  const cookiesOption = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIES_EXPIRES_IN * 24 * 60 * 60 * 1000
    ),
    secure: true,
    httpOnly: true,
  };

  res.cookie("jwt", token, cookiesOption);
  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      username: user.username,
      email: user.email,
      photo: user.photo,
      mobile: user.mobile,
      role: user.role,
    },
  });
};

// Create new user
exports.createUser = catchAsync(async (req, res, next) => {
  const body = req.body;
  const randomNumber = generateSixDigitRandomNumber();

  await userModel.create({
    username: body?.username,
    email: body?.email,
    countryCode: body?.countryCode,
    mobile: body?.mobile,
    password: body.password,
    role: body.role,
    email_verification_token: randomNumber,
    login_type: body.loginType,
    email_verified: 0,
  });

  sendEmail(
    body.email,
    "OTP pls do not disclose with anyone!",
    "OTPtemplates",
    { otp: randomNumber }
  );

  return res.status(201).json({
    msg: "User created successfully",
  });
});

// Sign in user
exports.signIn = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const randomNumber = generateSixDigitRandomNumber();

  if (!email || !password)
    return next(new AppError("Email and password are required", 400));

  const getRec = await userModel.findOne({ where: { email } });
  if (!getRec) return next(new AppError("Email or password is incorrect", 404));

  const isMatch = await bcrypt.compare(password, getRec.password);
  if (!isMatch)
    return next(new AppError("Email or password is incorrect", 404));

  if (Number(getRec.email_verified) === 0) {
    await userModel.update(
      { email_verification_token: randomNumber },
      { where: { id: getRec.id } }
    );
    sendEmail(email, "OTP pls do not disclose with anyone!", "OTPtemplates", {
      otp: randomNumber,
    });

    return res.status(200).json({
      status: "success",
      message: "Please verify your email ID first!",
    });
  }

  createSendToken(getRec, 200, res);
});

// Forgot password controller
exports.forgetPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;
  return forPassword(res, email, next);
});

// Verify OTP

exports.verifyOTP = catchAsync(async (req, res, next) => {
  const { otp, email } = req.body;

  // Basic validation
  if (!otp || String(otp).length < 4) {
    return next(new AppError("This is not a valid OTP", 400));
  }

  // Check if OTP was generated within the last 5 minutes
  const checkEmail = await userModel.findOne({
    where: {
      email,
      updatedAt: {
        [Op.gt]: literal("DATE_SUB(NOW(), INTERVAL 5 MINUTE)"),
      },
    },
  });

  // If not found or expired, redirect to resend logic
  if (!checkEmail) {
    return forPassword(res, email, next); // custom resend OTP logic
  }

  // Debug logs
  console.log("Provided OTP:", otp);
  console.log("DB OTP:", checkEmail.email_verification_token); // corrected key spelling

  // Safe comparison (as string)
  if (String(checkEmail.email_verification_token) !== String(otp)) {
    return next(new AppError("Incorrect OTP. Please try again!", 400));
  }

  // Update verified flag
  await userModel.update({ email_verified: "1" }, { where: { email } });

  // Success response
  return res.status(200).json({
    status: "success",
    message: "OTP verified successfully",
  });
});


// Update Password
exports.updatePassword = catchAsync(async (req, res, next) => {
  const { email, otp, password } = req.body;

  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);

  const verify = await userModel.findOne({
    where: {
      email,
      email_verification_token: otp,
      updatedAt: { [Op.gt]: tenMinutesAgo },
    },
  });

  if (!verify)
    return next(new AppError("OTP expired or invalid. Please try again.", 400));

  const hashedPassword = await bcrypt.hash(password, 12);

  await userModel.update(
    {
      email_verification_token: "",
      password: hashedPassword,
    },
    { where: { email } }
  );

  return res.status(200).json({
    status: "success",
    message: "Password updated! Please login again.",
  });
});
