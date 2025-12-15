import express from "express";
import User from "../model/userModel.js";
import multer from "multer";
import path from "path";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

// STORAGE
const storage = multer.diskStorage({
  destination: "public/profile/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ⭐ UPDATE PROFILE DETAILS + IMAGE
router.put(
  "/update/:userId",
  upload.single("profileImage"),
  async (req, res) => {
    try {
      const { userId } = req.params;

      const updateData = {
        username: req.body.username,
        contact: req.body.contact,
        address: req.body.address,
      };

      if (req.file) {
        updateData.profileImage = `/profile/${req.file.filename}`;
      }

      const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
        new: true,
      }).select("-password");

      return send(res, RESPONSE.SUCCESS, { user: updatedUser });
    } catch (err) {
      console.log("Update Profile Error:", err);
      return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
    }
  }
);

export default router;
