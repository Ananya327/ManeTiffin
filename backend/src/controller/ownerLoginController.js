// backend/src/controller/ownerLoginController.js

import { Router } from "express";
import Owner from "../model/ownerModel.js";
import bcrypt from "bcryptjs";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// OWNER LOGIN API (Separate file)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) return send(res, setErrmsg(RESPONSE.REQUIRED, "email"));
    if (!password) return send(res, setErrmsg(RESPONSE.REQUIRED, "password"));

    // Find owner
    const owner = await Owner.findOne({ email });
    if (!owner)
      return send(
        res,
        setErrmsg(RESPONSE.INVALID, "Invalid email ")
      );

    // Check approval
    if (owner.status !== "approved") {
      return send(
        res,
        setErrmsg(RESPONSE.INVALID, "Your account is not approved by admin yet")
      );
    }

    // Password check
    const isMatch = await bcrypt.compare(password, owner.password);
    if (!isMatch)
      return send(
        res,
        setErrmsg(RESPONSE.INVALID, "Invalid   password")
      );

    // Success
   return send(res, RESPONSE.SUCCESS, {
  message: "Login successful",
  token: "owner-token",
  ownerId: owner._id,
});

  } catch (error) {
    console.log("OWNER LOGIN ERROR =>", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
