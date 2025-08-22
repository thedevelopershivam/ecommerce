const multer = require("multer");
const storage = multer.memoryStorage();

const uploadNone = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        cb(null, false);
    }
});

module.exports = uploadNone;