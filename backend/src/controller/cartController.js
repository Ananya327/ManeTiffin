import express from "express";
import Cart from "../model/cartModel.js";
import Item from "../model/ItemModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

/* --------------------------------------------
   ⭐ ADD TO CART
--------------------------------------------- */
router.post("/add", async (req, res) => {
  try {
    const { userId, itemId, quantity } = req.body;

    if (!userId || !itemId) {
      return send(
        res,
        setErrmsg(RESPONSE.REQURIED, "UserId or ItemId missing")
      );
    }

    // Check if item exists
    const itemExists = await Item.findById(itemId);
    if (!itemExists) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Item no longer exists"));
    }

    // Check if already in cart
    const existing = await Cart.findOne({ userId, itemId });

    if (existing) {
      existing.quantity += quantity;
      await existing.save();

      return send(res, RESPONSE.SUCCESS, {
        message: "Cart updated successfully",
        updated: true,
      });
    }

    const cartItem = await Cart.create({ userId, itemId, quantity });

    return send(res, RESPONSE.SUCCESS, {
      message: "Item added to cart",
      cartItem,
    });
  } catch (err) {
    console.log("Add to Cart Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

/* --------------------------------------------
   ⭐ GET CART
--------------------------------------------- */
router.get("/list/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const cartItems = await Cart.find({ userId }).populate("itemId");

    // ⭐ Remove items whose itemId = null
    const filtered = cartItems.filter((i) => i.itemId !== null);

    return send(res, RESPONSE.SUCCESS, { cartItems: filtered });
  } catch (err) {
    console.log("Cart Fetch Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

/* --------------------------------------------
   ⭐ UPDATE QUANTITY
--------------------------------------------- */
router.put("/update", async (req, res) => {
  try {
    const { cartId, quantity } = req.body;

    if (!cartId) {
      return send(res, setErrmsg(RESPONSE.REQURIED, "Cart ID missing"));
    }

    const cartItem = await Cart.findById(cartId);
    if (!cartItem) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Cart item not found"));
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    return send(res, RESPONSE.SUCCESS, {
      message: "Quantity updated",
      cartItem,
    });
  } catch (err) {
    console.log("Update Cart Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

/* --------------------------------------------
   ⭐ REMOVE FROM CART
--------------------------------------------- */
router.delete("/remove/:cartId", async (req, res) => {
  try {
    const { cartId } = req.params;

    const deleted = await Cart.findByIdAndDelete(cartId);

    if (!deleted) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Item not found"));
    }

    return send(res, RESPONSE.SUCCESS, {
      message: "Item removed from cart",
    });
  } catch (err) {
    console.log("Delete Cart Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
