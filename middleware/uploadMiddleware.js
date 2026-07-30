import multer from "multer";
import path from "path";

/**
 * Configure storage destination and file naming.
 */
const storage = multer.diskStorage({
  /**
   * Define folder where files will be stored.
   */
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  /**
   * Generate a unique file name.
   */
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname));
  },
});

/**
 * Validate uploaded file type.
 */
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and PDF files are allowed"), false);
  }
};

/**
 * Configure Multer upload middleware.
 */
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

export default upload;
