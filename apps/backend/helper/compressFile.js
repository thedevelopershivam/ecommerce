const sharp = require("sharp");
const path = require("path");
const fs = require("fs").promises;

const processImageFolder = path.join(__dirname, "../assets/images/compress");

const compressFile = async (files) => {
    const processedImages = [];


    console.log({files});

    // Create the destination folder if it doesn't exist
    await fs.mkdir(processImageFolder, { recursive: true });

    console.log('Process Image Folder:', processImageFolder);

    // Process and save each file with sharp
    await Promise.all(
        files.map(async (file) => {
            console.log('Processing file:', file.originalname);

            const processedImageBuffer = await sharp(file.buffer)
                .resize({ width: 400, height: 400, fit: 'inside' })
                .toBuffer();

            const fileName = Date.now() + "_" + Math.floor(1000 + Math.random() * 9000) + "_" + file.originalname;
            const processedImagePath = path.join(processImageFolder, `${fileName}`);

            console.log('Saving processed image to:', processedImagePath);

            // Save the processed image
            await fs.writeFile(processedImagePath, processedImageBuffer);

            processedImages.push({
                originalname: file.originalname,
                mimetype: file.mimetype,
                processedImagePath: `http://localhost:8000/files/images/compress/${fileName}`,
            });

            console.log('Image processed and saved:', file.originalname);
        })
    );

    console.log('All files processed and saved.');
    return processedImages;
};

module.exports = compressFile;
