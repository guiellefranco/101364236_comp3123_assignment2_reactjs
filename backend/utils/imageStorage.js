const cloudinary = require('../config/cloudinary');
const { randomUUID } = require('crypto');
const logger = require('./logger');

// Upload employee profile picture
const uploadImage = (file) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: 'comp3123_assignment2/employees',
                public_id: randomUUID(),
                resource_type: 'image',
                allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
                overwrite: false
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve({
                    profile_picture: result.secure_url,
                    profile_picture_id: result.public_id
                });
            }
        );

        stream.end(file.buffer);
    });
};

// Remove an image from Cloudinary
const deleteImage = async (publicId) => {
    if (!publicId) {
        return;
    }

    try {
        await cloudinary.uploader.destroy(publicId, {
            resource_type: 'image',
            invalidate: true
        });

    } catch (error) {
        logger.warn('Cloudinary image cleanup failed', {
            errorType: error.name
        });
    }
};

module.exports = {
    uploadImage,
    deleteImage
};