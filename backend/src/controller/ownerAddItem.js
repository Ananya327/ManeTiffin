import { Router } from "express";
import productUpload from "../middelware/productUpload.js";

import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";
import Item from "../model/ItemModel.js";

const router = Router();

// Allowed categories
const ALLOWED_CATEGORIES = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snacks",
  "Starter",
  "South Indian",
  "North Indian",
  "Tea & Coffee",
  "Cakes & Pastries",
];

// ADD NEW ITEM
router.post("/additems", productUpload.single("image"), async (req, res) => {
  try {
    const { productName, description, category, price, rating, popularity } =
      req.body;

    // Validations
    if (!productName)
      return send(res, setErrmsg(RESPONSE.REQUIRED, "product name"));
    if (!description)
      return send(res, setErrmsg(RESPONSE.REQUIRED, "description"));
    if (!category) return send(res, setErrmsg(RESPONSE.REQUIRED, "category"));
    if (!ALLOWED_CATEGORIES.includes(category))
      return send(res, setErrmsg(RESPONSE.INVALID, "category not allowed"));
    if (!price) return send(res, setErrmsg(RESPONSE.REQUIRED, "price"));
    if (!req.file) return send(res, setErrmsg(RESPONSE.REQUIRED, "image"));

    // Save item
    const item = await Item.create({
      ownerId: req.body.ownerId, // ADD THIS
      productName,
      description,
      category,
      price,
      rating,
      popularity,
      image: req.file.filename,
    });


   return send(
     res,RESPONSE.SUCCESS
   );
  } catch (err) {
    console.error("Add Item Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
