const express = require("express");
const router = express.Router();
const authController = require("../../controllers/auth/auth.controller");


// User registration route
router.post("/register", authController.createUser);
router.post("/login", authController.signIn);
router.post("/forgot-password", authController.forgetPassword);
router.post("/verify-otp", authController.verifyOTP);

module.exports = router;
