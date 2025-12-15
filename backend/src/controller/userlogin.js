import { Router } from "express";
import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.post("/userlogin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) return send(res, setErrmsg(RESPONSE.REQURIED, "email"));
    if (!password) return send(res, setErrmsg(RESPONSE.REQURIED, "password"));

    const user = await User.findOne({ email });
    if (!user) {
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid email "));
    }

    // ❗ User must be approved
    if (user.status !== "approved") {
      return send(
        res,
        setErrmsg(RESPONSE.INVALID, "Your account is not approved yet")
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid  password"));

    return send(res, RESPONSE.SUCCESS, {
      message: "Login successful",
      userId: user._id,
      token: "dummy-user-token",
    });
  } catch (error) {
    console.log("USER LOGIN ERROR =>", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
