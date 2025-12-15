import { Router } from "express";
import Item from "../model/ItemModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// ⭐ UPDATE STOCK STATUS
router.put("/stock/:itemId", async (req, res) => {
  try {
    const { itemId } = req.params;
    const { inStock } = req.body;

    const updated = await Item.findByIdAndUpdate(
      itemId,
      { inStock },
      { new: true }
    );

    if (!updated) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Item not found"));
    }

    return send(res, RESPONSE.SUCCESS, {
      message: "Stock status updated",
      item: updated,
    });
  } catch (err) {
    console.log("Stock Update Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
