const fs = require('fs');
const path = require('path');

module.exports.removeFile = async (file) => {
    
    file = file.replace("http://localhost:8000/files/", '');
    const filePath = fs.stat(`./assets/${file}`, (err, stats) => {
        
        const filePath = path.join(`./assets/${file}`);
        
        if (filePath && fs.existsSync(filePath)) {
            fs.unlink(filePath, (error) => {
                if (error) throw new Error('Could not delete file');
                return "file deleted";
            })
        }
        
    })
}