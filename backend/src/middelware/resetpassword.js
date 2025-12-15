import { Router } from "express";
import Admin from "../model/adminModel.js";
import Owner from "../model/ownerModel.js";
import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/* ============================================================
   RESET PASSWORD FOR ADMIN / OWNER / USER IN SAME FILE
   role must be sent from frontend: "admin" | "owner" | "user"
============================================================ */

router.post("/resetpassword", async (req, res) => {
  try {
    const { role, email, newPassword, confirmPassword } = req.body;

    // Validate fields
    if (!role) return send(res, setErrmsg(RESPONSE.REQURIED, "role"));
    if (!email) return send(res, setErrmsg(RESPONSE.REQURIED, "email"));
    if (!newPassword)
      return send(res, setErrmsg(RESPONSE.REQURIED, "new password"));
    if (!confirmPassword)
      return send(res, setErrmsg(RESPONSE.REQURIED, "confirm password"));

    // Password validation
    let isPassword = newPassword.match(
      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/
    );
    if (!isPassword) {
      return send(res, setErrmsg(RESPONSE.INVALID, "Password is too weak"));
    }

    // Check passwords match
    if (newPassword !== confirmPassword) {
      return send(res, setErrmsg(RESPONSE.INVALID, "Passwords do not match"));
    }

    let Model;

    // Choose model based on role
    if (role === "admin") {
      Model = Admin;
    } else if (role === "owner") {
      Model = Owner;
    } else if (role === "user") {
      Model = User;
    } else {
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid role"));
    }

    // Find user/admin/owner
    const person = await Model.findOne({ email });
    if (!person)
      return send(res, setErrmsg(RESPONSE.NOOWner, "Email not found"));

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    person.password = hashedPassword;
    await person.save();

    return send(res, RESPONSE.SUCCESS, {
      message: `${role} password reset successful`,
    });
  } catch (error) {
    console.error("❌ Reset Password Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Something went wrong"));
  }
});

export default router;
