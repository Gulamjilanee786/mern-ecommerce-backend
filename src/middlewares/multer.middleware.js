import multer from "multer";
import fs from "fs";
import crypto from "crypto";
import path from "path";
import CustomError from "./errorHandler.middleware.js";

const multerUploader = () => {
  const upload_folder = "uploads/";
  //* max file size in MB
  const maxFileSize = 5 * 1024 * 1024;

  const allowed_exts = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
  const allowed_mime_types = [
    "image/jpg",
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/svg+xml",
  ];

  //* create upload folder if not exists
  if (!fs.existsSync(upload_folder)) {
    fs.mkdirSync(upload_folder, { recursive: true });
  }

  //* disk storage
  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, upload_folder);
    },
    filename: (req, file, cb) => {
      const random = crypto.randomBytes(16).toString("hex");
      const fileName = random + "-" + file.originalname;
      cb(null, fileName);
    },
  });

  //* file filter
  const fileFilter = (req, file, cb) => {
    const extname = path.extname(file.originalname);

    if (!allowed_exts.includes(extname)) {
      const error = new CustomError(
        `Invalid file extension.Only ${allowed_exts.join(",")} files are allowed`,
        400,
      );
      cb(error);
    }

    if (!allowed_mime_types.includes(file.mimetype)) {
      const error = new CustomError(
        `Invalid file type.Only ${allowed_mime_types.join(",")} files are allowed`,
        400,
      );
      cb(error);
    }

    cb(null, true);
  };

  //* multer instance
  const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: maxFileSize },
  });
  return upload;
};


export default multerUploader;
