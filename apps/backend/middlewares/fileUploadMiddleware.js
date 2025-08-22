const multer = require("multer");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs").promises; // Using fs.promises for async file operations
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");


const imageMimeTypes = ["image/jpg", "image/jpeg", "image/png", "image/gif", "image/webp", "image/svg", "image/bmp", "image/tiff", "image/tif", "image/heif", "image/heic", "image/avif" ];



const imageFilter = (req, file, cb) => {

    if (imageMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new AppError('Invalid file type. Only image files are allowed.', 400), false);
    }
};

const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter: imageFilter,
    limits: {
        files: 5,
    },

});


const destinationFolder = path.join(__dirname, "../assets/images/real");
const processImageFolder = path.join(__dirname, "../assets/images/compress");

const imageCompressor = catchAsync(async (req, res, next) => {
    
    if (!req.files || req.files.length === 0) {
        return next();
    }

    req.processedImages = [];

    // Create the destination folder if it doesn't exist
    await fs.mkdir(destinationFolder, { recursive: true });

    // Process and save each file with sharp
    await Promise.all(
        req.files.map(async (file) => {
            const processedImageBuffer = await sharp(file.buffer)
                .resize({ width: 400, height: 400, fit: 'inside' })
                .toBuffer();

            const fileName = Date.now() + "_" + Math.floor(1000 + Math.random() * 9000) + "_" + file.originalname;

            const originalImagePath = path.join(destinationFolder, `${fileName}`);
            const processedImagePath = path.join(processImageFolder, `${fileName}`);

            // Save the original image
            await fs.writeFile(originalImagePath, file.buffer);

            // Save the processed image
            await fs.writeFile(processedImagePath, processedImageBuffer);

            req.processedImages.push({
                originalname: file.originalname,
                mimetype: file.mimetype,
                originalImagePath: `http://localhost:8000/files/images/real/${fileName}`,
                processedImagePath: `http://localhost:8000/files/images/compress/${fileName}`,
            });

        })
    );
    next();
});

module.exports = { upload, imageCompressor };
