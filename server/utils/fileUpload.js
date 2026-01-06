const multer = require('multer');
const path = require('path');
const fs = require('fs');
const config = require('../config/server');
const { validateFileType } = require('./validators');

const ensureUploadDirectories = () => {
  const directories = [
    path.join(config.uploadPath, 'documents'),
    path.join(config.uploadPath, 'receipts'),
    path.join(config.uploadPath, 'employee-docs')
  ];

  directories.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
};

ensureUploadDirectories();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath = config.uploadPath;
    
    if (req.route.path.includes('retirement') || req.route.path.includes('receipt')) {
      uploadPath = path.join(config.uploadPath, 'receipts');
    } else if (req.route.path.includes('employee')) {
      uploadPath = path.join(config.uploadPath, 'employee-docs');
    } else {
      uploadPath = path.join(config.uploadPath, 'documents');
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase().substring(1);
  
  // Check if it's a document upload
  if (req.route.path.includes('import') || req.route.path.includes('legacy')) {
    if (config.allowedDocumentTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type. Allowed types: ${config.allowedDocumentTypes.join(', ')}`), false);
    }
  } 
  // Check if it's a receipt/image upload
  else if (req.route.path.includes('retirement') || req.route.path.includes('receipt')) {
    if (config.allowedImageTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type. Allowed types: ${config.allowedImageTypes.join(', ')}`), false);
    }
  } 
  else {
    cb(null, true);
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: config.maxFileSize
  },
  fileFilter
});

module.exports = {
  upload,
  uploadSingle: (fieldName) => upload.single(fieldName),
  uploadMultiple: (fieldName, maxCount = 10) => upload.array(fieldName, maxCount),
  uploadFields: (fields) => upload.fields(fields)
};
