import multer from "multer";
import path from "path";
import fs from "fs";

// ⭐ Auto-create folder if missing
const adminFolder = path.join("public", "adminprofile");

if (!fs.existsSync(adminFolder)) {
  fs.mkdirSync(adminFolder, { recursive: true });
  console.log("📁 Created missing folder:", adminFolder);
}

// ⭐ Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, adminFolder);
  },
  filename: (req, file, cb) => {
    const unique = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  if (
    file.mimetype.includes("image/png") ||
    file.mimetype.includes("image/jpeg") ||
    file.mimetype.includes("image/jpg")
  ) {
    cb(null, true);
  } else {
    cb(null, false);
    cb(new Error("Only JPG, JPEG, PNG allowed"));
  }
};

const adminProfileUpload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 2 }, // 2MB
  fileFilter,
});

export default adminProfileUpload;
