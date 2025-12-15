import { Router } from "express";
import User from "../model/userModel.js";
import bcrypt from "bcrypt";
import upload from "../middelware/adupload.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.post(
  "/userregister",
  upload.single("aadhaarImage"),
  async (req, res) => {
    try {
      let { username, password, firstname, lastname, email, contact, address } =
        req.body || {};

      if (!username) return send(res, setErrmsg(RESPONSE.REQURIED, "username"));
      if (!email) return send(res, setErrmsg(RESPONSE.REQURIED, "email"));
      if (!password) return send(res, setErrmsg(RESPONSE.REQURIED, "password"));
      if (!firstname)
        return send(res, setErrmsg(RESPONSE.REQURIED, "firstname"));
      if (!lastname) return send(res, setErrmsg(RESPONSE.REQURIED, "lastname"));
      if (!contact)
        return send(res, setErrmsg(RESPONSE.REQURIED, "contact number"));
      if (!address) return send(res, setErrmsg(RESPONSE.REQURIED, "address"));

      let isEmailValid = email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/);
      if (!isEmailValid) return send(res, setErrmsg(RESPONSE.INVALID, "email"));

      let isPhoneValid = contact.match(/^[6-9]\d{9}$/);
      if (!isPhoneValid)
        return send(res, setErrmsg(RESPONSE.INVALID, "phone number"));

      let isStrongPassword = password.match(
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/
      );
      if (!isStrongPassword)
        return send(res, setErrmsg(RESPONSE.INVALID, "password"));

      let exists = await User.findOne({ email });
      if (exists) return send(res, setErrmsg(RESPONSE.ALREADYEXIT, "email"));

      let encryptedPassword = await bcrypt.hash(password, 10);

      await User.create({
        ...req.body,
        password: encryptedPassword,
        aadhaarImage: req.file?.filename || null,
        status: "pending",
      });

         return send(res, RESPONSE.SUCCESS, {
           message: "Registration submitted. Wait for admin approval.",
         });
    } catch (err) {
      console.log("User Registration Error:", err);
      return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
    }
  }
);

export default router;
