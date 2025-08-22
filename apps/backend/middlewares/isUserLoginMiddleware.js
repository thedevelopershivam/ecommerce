const jwt = require('jsonwebtoken');
const { promisify } = require("util");
const userModel = require('../models/auth/userModel');
const catchAsync = require('../utils/catchAsync');

exports.isUserLoginMiddleware = catchAsync(async (req, res, next) => {
    let token = "";
    
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        // If there's no token, set req.user to null and call next()
        res.user = null;
        return next();
    }

    try {
        // Verify token
        const decode = await promisify(jwt.verify)(token, process.env.TOKEN_SECRET);

        // Check if user still exists
        const userExist = await userModel.findOne({
            where: { id: decode.id },
            attributes: { exclude: ['password', 'confirmPassword'] },
        });

        if (!userExist) {
            // If user does not exist, set req.user to null and call next()
            res.user = null;
            return next();
        }

        // Check if password changed after the token was issued
        const jwtCreatedTime = decode.iat;
        let passwordLastChanged = Math.floor(userExist.updatedAt.getTime() / 1000);

        if (jwtCreatedTime < passwordLastChanged) {
            // If password was changed after token was issued, set req.user to null and call next()
            res.user = null;
            return next();
        }

        // Attach user to the request object
        res.user = userExist.dataValues;
        next();
    } catch (err) {
        // If token verification fails, set req.user to null and call next()
        res.user = null;
        next();
    }
});
