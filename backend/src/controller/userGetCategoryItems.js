import { Router } from "express";
import Item from "../model/ItemModel.js";
import Owner from "../model/ownerModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

// ⭐ GET ALL ITEMS BY CATEGORY (ALL OWNERS)
router.get("/items/category/:category", async (req, res) => {
  try {
    const category = req.params.category;

    // fetch all items in selected category (case insensitive)
    const items = await Item.find({
      category: { $regex: new RegExp("^" + category + "$", "i") }
    }).lean();

    if (!items.length)
      return send(res, setErrmsg(RESPONSE.NO_DATA, "No items found"));

    // attach tiffin home name
    const result = await Promise.all(
      items.map(async (item) => {
        const owner = await Owner.findById(item.ownerId).select(
          "username contact address"
        );

        return {
          ...item,
          tiffinHomeName: owner?.username || "Unknown Owner",
          tiffinContact: owner?.contact || "Not Available",
          tiffinAddress: owner?.address || "Not Provided",
        };
      })
    );

    return send(res, RESPONSE.SUCCESS, { items: result });
  } catch (err) {
    console.log(err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
