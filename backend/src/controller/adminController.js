import { Router } from "express";
import Admin from "../model/adminModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.post("/login", async (req, res) => {
  try {
    console.log("LOGIN BODY:", req.body);
    const { email, password } = req.body;

    if (!email) return send(res, setErrmsg(RESPONSE.REQURIED, "email"));
    if (!password) return send(res, setErrmsg(RESPONSE.REQURIED, "password"));

    const admin = await Admin.findOne({ email });
    if (!admin)
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Admin not found"));

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch)
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid credentials"));

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_KEY || "mysecretkey",
      { expiresIn: "1d" }
    );

    // ⭐ CHANGED id → _id (to match frontend)
    const responseData = {
      message: "Login successful",
      token,
      admin: {
        _id: admin._id,
        email: admin.email,
      },
    };

    return send(res, RESPONSE.SUCCESS, responseData);
  } catch (error) {
    console.error("❌ Admin Login Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Something went wrong"));
  }
});

export default router;
