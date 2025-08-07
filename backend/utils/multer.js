const multer = require('multer');
const { ApiError } = require('./index');

// Configure multer for memory storage (to work with Cloudinary)
const storage = multer.memoryStorage();

// File filter function
const fileFilter = (req, file, cb) => {
  // Check if file is an image
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Only image files are allowed'), false);
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: fileFilter,
});

// Middleware for single file upload
const uploadSingle = (fieldName) => upload.single(fieldName);

// Middleware for multiple files upload
const uploadMultiple = (fieldName, maxCount = 5) => upload.array(fieldName, maxCount);

// Middleware for multiple fields with files
const uploadFields = (fields) => upload.fields(fields);

// Video file filter
const videoFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Only video files are allowed'), false);
  }
};

// Configure multer for video uploads
const videoUpload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit for videos
  },
  fileFilter: videoFilter,
});

// Middleware for single video upload
const uploadSingleVideo = (fieldName) => videoUpload.single(fieldName);

// General file filter (images and videos)
const generalFileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Only image and video files are allowed'), false);
  }
};

// Configure multer for general uploads (images and videos)
const generalUpload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: generalFileFilter,
});

// Middleware for general file upload
const uploadGeneral = (fieldName) => generalUpload.single(fieldName);
const uploadGeneralMultiple = (fieldName, maxCount = 5) => generalUpload.array(fieldName, maxCount);

module.exports = {
  upload,
  uploadSingle,
  uploadMultiple,
  uploadFields,
  uploadSingleVideo,
  uploadGeneral,
  uploadGeneralMultiple,
};
