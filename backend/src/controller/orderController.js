import express from "express";
import Order from "../model/OrderModel.js";
import Cart from "../model/cartModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

/* ---------------------------------------------------
   ⭐ PLACE ORDER (REQUIRES DELIVERY ADDRESS)
---------------------------------------------------- */
router.post("/place", async (req, res) => {
  try {
    const { userId, deliveryAddress } = req.body;

    if (!userId) {
      return send(res, setErrmsg(RESPONSE.REQUIRED, "User ID missing"));
    }

    if (!deliveryAddress || deliveryAddress.trim() === "") {
      return send(
        res,
        setErrmsg(RESPONSE.REQUIRED, "Delivery address missing")
      );
    }

    let cartItems = await Cart.find({ userId }).populate("itemId");

    if (cartItems.length === 0) {
      return send(res, setErrmsg(RESPONSE.NO_DATA, "Cart is empty"));
    }

    const validCartItems = cartItems.filter((c) => c.itemId !== null);

    let items = [];
    let totalAmount = 0;
    let ownerId = null;

    validCartItems.forEach((c) => {
      items.push({
        itemId: c.itemId._id,
        quantity: c.quantity,
      });

      totalAmount += c.quantity * c.itemId.price;
      ownerId = c.itemId.ownerId;
    });

    const order = await Order.create({
      userId,
      ownerId,
      items,
      totalAmount,
      deliveryAddress,
    });

    await Cart.deleteMany({ userId });

    return send(res, RESPONSE.SUCCESS, {
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.log("Order Place Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ OWNER — View Own Orders
---------------------------------------------------- */
router.get("/owner/:ownerId", async (req, res) => {
  try {
    const orders = await Order.find({ ownerId: req.params.ownerId })
      .populate("userId")
      .populate("items.itemId");

    return send(res, RESPONSE.SUCCESS, { orders });
  } catch (error) {
    console.log("Owner Orders Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ OWNER — Change Basic Status
---------------------------------------------------- */
router.put("/status/:orderId", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected", "completed"].includes(status)) {
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid status"));
    }

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true }
    );

    return send(res, RESPONSE.SUCCESS, { order });
  } catch (error) {
    console.log("Status Update Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ OWNER — Advanced Status Flow
---------------------------------------------------- */
router.put("/update-status", async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    return send(res, RESPONSE.SUCCESS, "Order status updated");
  } catch (error) {
    console.log(error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ USER — View All Own Orders
---------------------------------------------------- */
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .populate("items.itemId")
      .populate("ownerId");

    return send(res, RESPONSE.SUCCESS, { orders });
  } catch (error) {
    console.log("User Orders Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ USER — Track Order
---------------------------------------------------- */
router.get("/track", async (req, res) => {
  try {
    const order = await Order.findById(req.query.orderId);
    return send(res, RESPONSE.SUCCESS, { status: order.status });
  } catch (error) {
    console.log(error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
