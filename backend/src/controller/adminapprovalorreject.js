// backend/src/controller/adminapprovalorreject.js
import express from "express";
import Owner from "../model/ownerModel.js";
import User from "../model/userModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

/* ------------------------------
    APPROVE OWNER
------------------------------ */
router.put("/owners/:id/approve", async (req, res) => {
  try {
    const owner = await Owner.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );

    if (!owner) return send(res, setErrmsg(RESPONSE.NOOWner, "No Owner found"));

    return send(res, RESPONSE.SUCCESS, { owner }, {}, "Owner Approved");
  } catch (err) {
    console.error(err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Something went wrong"));
  }
});

/* ------------------------------
    REJECT OWNER
------------------------------ */
router.put("/owners/:id/reject", async (req, res) => {
  try {
    const owner = await Owner.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    if (!owner) return send(res, setErrmsg(RESPONSE.NOOWner, "No Owner found"));

    return send(res, RESPONSE.SUCCESS, { owner }, {}, "Owner Rejected");
  } catch (err) {
    console.error(err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Something went wrong"));
  }
});


router.put("/users/:id/approve", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );

    if (!user) return send(res, setErrmsg(RESPONSE.NOUSER, "No User found"));

    return send(res, RESPONSE.SUCCESS, { user }, {}, "User Approved");
  } catch (err) {
    console.error(err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Something went wrong"));
  }
});


router.put("/users/:id/reject", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    if (!user) return send(res, setErrmsg(RESPONSE.NOUSER, "No User found"));

    return send(res, RESPONSE.SUCCESS, { user }, {}, "User Rejected");
  } catch (err) {
    console.error(err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Something went wrong"));
  }
});

export default router;
