import { Router } from "express";
import Item from "../model/ItemModel.js";
import Owner from "../model/ownerModel.js";
import { send } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.get("/allitems", async (req, res) => {
  try {
    const items = await Item.find().lean();

    // Fetch owner name for each item
    for (let item of items) {
      const owner = await Owner.findById(item.ownerId).lean();
      item.ownerName = owner?.username || "Unknown Tiffin Home";
    }

    return send(res, RESPONSE.SUCCESS, { items });
  } catch (err) {
    console.log("Get Items Error:", err);
    return send(res, RESPONSE.UNKNOWN_ERROR);
  }
});

export default router;
