// multer-local-config.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Define the uploads directory path: /project-root/public/uploads
const UPLOAD_DIR = path.join(__dirname, 'public', 'uploads');

// Ensure the directory exists (This is a safety check)
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// 1. Configure Multer Disk Storage Engine
const diskStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Files will be saved in the /public/uploads directory
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        // Filename format: timestamp-random.ext
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

// 2. Configure Multer Upload Middleware (SIMPLIFIED FOR DEBUGGING)
const upload = multer({
    storage: diskStorage,
    // limits: { fileSize: 10 * 1024 * 1024 }, // <-- COMMENTED OUT
    // fileFilter: (req, file, cb) => {      // <-- COMMENTED OUT
    //     if (file.mimetype.startsWith('image/')) {
    //         cb(null, true);
    //     } else {
    //         cb(new Error('Only image files are allowed!'), false);
    //     }
    // }
});

module.exports = upload;