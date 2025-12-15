// backend/src/controller/adminGetPendingOwners.js
import express from "express";
import Owner from "../model/ownerModel.js";
import User from "../model/userModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

// GET both pending owners + users
router.get("/viewnotification", async (req, res) => {
  try {
    const owners = await Owner.find({ status: "pending" });
    const users = await User.find({ status: "pending" });

    return send(res, RESPONSE.SUCCESS, { owners, users });
  } catch (err) {
    console.log("Notification Fetch Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Fetch error"));
  }
});

export default router;
