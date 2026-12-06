const multer = require('multer');

// Supported image formats
const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'
];

// Configure temporary in-memory storage
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1,
        fields: 20,
        fieldSize: 64 * 1024
    },
    fileFilter: (req, file, callback) => {
        if (!allowedTypes.includes(file.mimetype)) {
            return callback(
                new Error('Only JPEG, PNG and WebP images are allowed')
            );
        }

        callback(null, true);
    }
});

// Handle upload errors and verify actual file contents
const uploadProfilePicture = (req, res, next) => {
    upload.single('profile_picture')(req, res, async (error) => {
        if (error) {
            if (error.code === 'LIMIT_FILE_SIZE') {
                return res.status(413).json({
                    message: 'Profile picture must not exceed 2 MB'
                });
            }

            return res.status(400).json({
                message: 'Invalid upload. Only JPEG, PNG and WebP images up to 2 MB are allowed.'
            });
        }

        try {
            if (req.file) {
                const { fileTypeFromBuffer } = await import('file-type');

                const detectedType = await fileTypeFromBuffer(
                    req.file.buffer
                );

                if (
                    !detectedType ||
                    !allowedTypes.includes(detectedType.mime) ||
                    detectedType.mime !== req.file.mimetype
                ) {
                    return res.status(400).json({
                        message: 'Invalid image file'
                    });
                }
            }

            next();

        } catch (error) {
            next(error);
        }
    });
};

module.exports = uploadProfilePicture;