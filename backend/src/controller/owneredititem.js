import { Router } from "express";
import Item from "../model/ItemModel.js";
import productUpload from "../middelware/productUpload.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/* ---------------------------------------------------
   ⭐ GET SINGLE ITEM (for edit page)
------------------------------------------------------ */
router.get("/item/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Item not found"));
    }

    return send(res, RESPONSE.SUCCESS, { item });
  } catch (err) {
    console.log("Get Item Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

/* ---------------------------------------------------
   ⭐ UPDATE ITEM (with or without new image)
------------------------------------------------------ */
router.put(
  "/update-item/:id",
  productUpload.single("image"), // image field name must match frontend
  async (req, res) => {
    try {
      const { productName, description, category, price, rating, popularity } =
        req.body;

      // Data to update
      const updateData = {
        productName,
        description,
        category,
        price,
        rating,
        popularity,
      };

      // If a new image is uploaded
      if (req.file) {
        updateData.image = req.file.filename;
      }

      const item = await Item.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
      });

      if (!item) {
        return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Item not found"));
      }

      return send(res, RESPONSE.SUCCESS, {
        message: "Item updated successfully",
        item,
      });
    } catch (err) {
      console.log("Update Item Error:", err);
      return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
    }
  }
);

export default router;
