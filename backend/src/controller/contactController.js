// src/controller/contactController.js
import { Router } from "express";
import Contact from "../model/ContactModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();


router.post("/send", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

  
    if (!name) return send(res, setErrmsg(RESPONSE.REQUIRED, "name"));
    if (!email) return send(res, setErrmsg(RESPONSE.REQUIRED, "email"));
    if (!phone) return send(res, setErrmsg(RESPONSE.REQUIRED, "phone"));
    if (!message) return send(res, setErrmsg(RESPONSE.REQUIRED, "message"));

    
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return send(res, setErrmsg(RESPONSE.INVALID, "email"));
    }

    
    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    
    return send(res, {
      ...RESPONSE.SUCCESS,
      data: { contactId: contact._id },
      message: "Your message has been sent successfully.",
    });
  } catch (err) {
    console.error("Contact Send Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});


// GET ALL CONTACT MESSAGES (ADMIN VIEW)
// GET /api/contact/all  (ADMIN VIEW)
router.get("/all", async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  console.log("DEBUG /api/contact/all — contacts length:", contacts.length);
  console.log("DEBUG sample:", contacts[0] || null);
  return res.status(200).json({ code: 200, message: "ok", data: { contacts } });
});



export default router;
