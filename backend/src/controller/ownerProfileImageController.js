// backend/src/controller/ownerProfileImageController.js
import { Router } from "express";
import profileUpload from "../middelware/profileUpload.js";
import Owner from "../model/ownerModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// PUT  /api/owner/update-profile-image/:id
router.put(
  "/update-profile-image/:id",
  profileUpload.single("profileImage"),
  async (req, res) => {
    try {
      // No file received
      if (!req.file) {
        // use your existing constant name REQURIED (typo kept same)
        return send(res, setErrmsg(RESPONSE.REQURIED, "Profile image"));
      }

      // Update owner record
      const owner = await Owner.findByIdAndUpdate(
        req.params.id,
        { profileImage: req.file.filename },
        { new: true }
      );

      if (!owner) {
        return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Owner not found"));
      }

      return send(res, RESPONSE.SUCCESS, {
        owner,
        message: "Profile photo updated",
      });
    } catch (error) {
      console.log("Profile Update Error:", error);
      return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
    }
  }
);

export default router;
