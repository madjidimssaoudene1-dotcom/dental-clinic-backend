/**
 * Upload a medical file.
 *
 * Returns information about the uploaded file.
 */
export const uploadMedicalFile = async (req, res) => {
  try {
    // Verify that a file was uploaded.
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    // Return uploaded file information.
    res.status(201).json({
      message: "File uploaded successfully",
      file: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: req.file.path,
        type: req.file.mimetype,
        size: req.file.size,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
