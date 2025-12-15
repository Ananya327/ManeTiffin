// backend/src/middelware/profileUpload.js
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Save all profile pics into: /public/profile
    cb(null, path.join("public/profile"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now();
    const ext = file.originalname.substring(
      file.originalname.lastIndexOf("."),
      file.originalname.length
    );
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype.includes("image/png") ||
    file.mimetype.includes("image/jpeg") ||
    file.mimetype.includes("image/jpg")
  ) {
    cb(null, true);
  } else {
    cb(null, false);
    cb(new Error("Only png/jpeg/jpg are allowed"));
  }
};

let maxSize = 1024 * 1024 * 2; // 2 MB

const profileUpload = multer({
  storage,
  fileFilter,
  limits: { fileSize: maxSize },
});

export default profileUpload;
