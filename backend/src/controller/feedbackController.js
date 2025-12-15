import { Router } from "express";
import Feedback from "../model/feedbackModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// ⭐ ADD FEEDBACK (User → Owner)
router.post("/add", async (req, res) => {
  try {
    const { userId, ownerId, rating, message } = req.body;

    if (!userId || !ownerId || !rating || !message) {
      return send(res, setErrmsg(RESPONSE.REQUIRED, "Missing fields"));
    }

    const feedback = await Feedback.create({
      userId,
      ownerId,
      rating,
      message,
    });

    return send(res, RESPONSE.SUCCESS, {
      message: "Feedback submitted",
      feedback,
    });
  } catch (err) {
    console.log("Feedback Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

// ⭐ GET FEEDBACK FOR OWNER
router.get("/owner/:ownerId", async (req, res) => {
  try {
    const feedback = await Feedback.find({
      ownerId: req.params.ownerId,
    }).populate("userId", "username");

    return send(res, RESPONSE.SUCCESS, { feedback });
  } catch (err) {
    console.log("Owner Feedback Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

// ⭐ GET ALL FEEDBACK (ADMIN)
router.get("/admin/all", async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate("userId", "username")
      .populate("ownerId", "username");

    return send(res, RESPONSE.SUCCESS, { feedback });
  } catch (err) {
    console.log("Admin Feedback Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
