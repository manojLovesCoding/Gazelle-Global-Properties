
import type { RequestHandler } from "express";
import multer from "multer";
import { fileTypeFromBuffer } from "file-type";

import ApiError from "../utils/ApiError.js";

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 10;

const storage = multer.memoryStorage();

const fileFilter: multer.Options["fileFilter"] = (
  _req,
  file,
  callback,
) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return callback(
      new ApiError(
        400,
        "Only JPEG, PNG, and WebP images are allowed.",
      ),
    );
  }

  callback(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: MAX_FILES,
  },
});

const uploadImages = upload.array("images", MAX_FILES);

export const uploadPropertyImages: RequestHandler = (
  req,
  res,
  next,
) => {
  uploadImages(req, res, async (error) => {
    if (error) {
      return next(error);
    }

    try {
      const files = req.files;

      if (!Array.isArray(files) || files.length === 0) {
        throw new ApiError(400, "Please upload at least one image.");
      }

      for (const file of files) {
        const detectedType = await fileTypeFromBuffer(file.buffer);

        if (
          !detectedType ||
          !ALLOWED_MIME_TYPES.includes(detectedType.mime) ||
          detectedType.mime !== file.mimetype
        ) {
          throw new ApiError(
            400,
            "An uploaded file contains invalid image content. Only genuine JPEG, PNG, and WebP images are allowed.",
          );
        }
      }

      next();
    } catch (validationError) {
      next(validationError);
    }
  });
};
