import express from "express";
import User from "../model/userModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

router.get("/profile/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return send(res, setErrmsg(RESPONSE.NO_DATA, "User not found"));
    }

    return send(res, RESPONSE.SUCCESS, { user });
  } catch (error) {
    console.log("User Profile Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
