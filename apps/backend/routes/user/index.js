const homeController = require("../../controllers/user/home.controller");


const express = require("express");
const router = express.Router();


router.get("/home-page", homeController.homeScreen);


module.exports = router;