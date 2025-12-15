import { Router } from "express";
import Owner from "../model/ownerModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.get("/profile/:id", async (req, res) => {
  try {
    const owner = await Owner.findById(req.params.id);

    if (!owner) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Owner not found"));
    }

    return send(res, RESPONSE.SUCCESS, { owner });
  } catch (error) {
    console.log("Get Profile Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
