import { Router } from "express";
import Order from "../model/OrderModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/* ------------------- ADMIN — GET ALL ORDERS ------------------- */
router.get("/all", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "firstname lastname email contact")
      .populate("ownerId", "username email contact")
      .populate("items.itemId", "productName price image")
      .sort({ createdAt: -1 });

    return send(res, RESPONSE.SUCCESS, { orders });
  } catch (error) {
    console.log("Admin Orders Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
