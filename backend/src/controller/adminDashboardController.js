import express from "express";
import Owner from "../model/ownerModel.js";
import User from "../model/userModel.js";
import Feedback from "../model/feedbackModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

router.get("/dashboard-stats", async (req, res) => {
  try {
    const totalRestaurants = await Owner.countDocuments({ status: "approved" });
    const totalUsers = await User.countDocuments();
    const pendingRequests = await Owner.countDocuments({ status: "pending" });
    const totalFeedback = await Feedback.countDocuments();

    return send(res, RESPONSE.SUCCESS, {
      totalRestaurants,
      totalUsers,
      pendingRequests,
      totalFeedback,
    });
  } catch (err) {
    console.error(err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Something went wrong"));
  }
});

export default router;
