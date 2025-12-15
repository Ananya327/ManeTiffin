import { Router } from "express";
import Item from "../model/ItemModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// GET ITEMS BY OWNER
router.get("/items", async (req, res) => {
  try {
    const ownerId = req.query.ownerId; // read ownerId from URL

    if (!ownerId) {
      return send(res, setErrmsg(RESPONSE.REQURIED, "ownerId"));
    }

    const items = await Item.find({ ownerId });

    return send(res, RESPONSE.SUCCESS, {
      message: "Items fetched successfully",
      items,
    });
  } catch (err) {
    console.log("Get Items Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
