const cloudinary = require('cloudinary').v2;
const { Readable } = require('stream');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload image buffer to Cloudinary
 * @param {Buffer} buffer - Image buffer
 * @param {string} folder - Cloudinary folder name (optional)
 * @param {string} publicId - Custom public ID (optional)
 * @param {Object} options - Additional upload options
 * @returns {Promise<Object>} Cloudinary upload result
 */
const uploadImage = (buffer, folder = 'uploads', publicId = null, options = {}) => {
  return new Promise((resolve, reject) => {
    const uploadOptions = {
      folder,
      resource_type: 'image',
      quality: 'auto',
      fetch_format: 'auto',
      ...options,
    };

    if (publicId) {
      uploadOptions.public_id = publicId;
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    // Convert buffer to stream and pipe to Cloudinary
    const stream = Readable.from(buffer);
    stream.pipe(uploadStream);
  });
};

/**
 * Upload multiple images to Cloudinary
 * @param {Array<Buffer>} buffers - Array of image buffers
 * @param {string} folder - Cloudinary folder name (optional)
 * @param {Object} options - Additional upload options
 * @returns {Promise<Array<Object>>} Array of Cloudinary upload results
 */
const uploadMultipleImages = async (buffers, folder = 'uploads', options = {}) => {
  try {
    const uploadPromises = buffers.map((buffer, index) => 
      uploadImage(buffer, folder, null, {
        ...options,
        public_id: options.public_id ? `${options.public_id}_${index}` : undefined
      })
    );
    
    const results = await Promise.all(uploadPromises);
    return results;
  } catch (error) {
    throw new Error(`Multiple upload failed: ${error.message}`);
  }
};

/**
 * Delete image from Cloudinary
 * @param {string} publicId - Public ID of the image to delete
 * @param {Object} options - Additional delete options
 * @returns {Promise<Object>} Cloudinary delete result
 */
const deleteImage = (publicId, options = {}) => {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: 'image',
    ...options,
  });
};

/**
 * Delete multiple images from Cloudinary
 * @param {Array<string>} publicIds - Array of public IDs to delete
 * @returns {Promise<Object>} Cloudinary bulk delete result
 */
const deleteMultipleImages = (publicIds) => {
  return cloudinary.api.delete_resources(publicIds, {
    resource_type: 'image',
  });
};

/**
 * Get image details from Cloudinary
 * @param {string} publicId - Public ID of the image
 * @returns {Promise<Object>} Image details
 */
const getImageDetails = (publicId) => {
  return cloudinary.api.resource(publicId, {
    resource_type: 'image',
  });
};

/**
 * Generate transformation URL for an image
 * @param {string} publicId - Public ID of the image
 * @param {Object} transformations - Transformation options
 * @returns {string} Transformed image URL
 */
const getTransformedImageUrl = (publicId, transformations = {}) => {
  return cloudinary.url(publicId, {
    resource_type: 'image',
    ...transformations,
  });
};

/**
 * Upload video to Cloudinary
 * @param {Buffer} buffer - Video buffer
 * @param {string} folder - Cloudinary folder name (optional)
 * @param {string} publicId - Custom public ID (optional)
 * @param {Object} options - Additional upload options
 * @returns {Promise<Object>} Cloudinary upload result
 */
const uploadVideo = (buffer, folder = 'videos', publicId = null, options = {}) => {
  return new Promise((resolve, reject) => {
    const uploadOptions = {
      folder,
      resource_type: 'video',
      quality: 'auto',
      ...options,
    };

    if (publicId) {
      uploadOptions.public_id = publicId;
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    // Convert buffer to stream and pipe to Cloudinary
    const stream = Readable.from(buffer);
    stream.pipe(uploadStream);
  });
};

/**
 * Delete video from Cloudinary
 * @param {string} publicId - Public ID of the video to delete
 * @returns {Promise<Object>} Cloudinary delete result
 */
const deleteVideo = (publicId) => {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: 'video',
  });
};

/**
 * Extract public ID from Cloudinary URL
 * @param {string} url - Cloudinary URL
 * @returns {string|null} Public ID or null if invalid URL
 */
const extractPublicId = (url) => {
  try {
    const matches = url.match(/\/([^\/]+)\.[^.]+$/);
    return matches ? matches[1] : null;
  } catch (error) {
    return null;
  }
};

/**
 * Check if Cloudinary is properly configured
 * @returns {boolean} True if configured, false otherwise
 */
const isConfigured = () => {
  return !!(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
};

module.exports = {
  cloudinary,
  uploadImage,
  uploadMultipleImages,
  deleteImage,
  deleteMultipleImages,
  getImageDetails,
  getTransformedImageUrl,
  uploadVideo,
  deleteVideo,
  extractPublicId,
  isConfigured,
};
