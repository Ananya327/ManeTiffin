import { Router } from "express";
import Item from "../model/ItemModel.js";
import Order from "../model/OrderModel.js";
import Feedback from "../model/feedbackModel.js";

const router = Router();

router.get("/dashboard/:ownerId", async (req, res) => {
  try {
    const ownerId = req.params.ownerId;

    // Total items
    const totalItems = await Item.countDocuments({ ownerId });

    // Today's date logic
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // Today's orders
    const todaysOrders = await Order.find({
      ownerId,
      createdAt: { $gte: startOfDay, $lte: endOfDay },
    });

    const todaysOrdersCount = todaysOrders.length;

    // Feedback count
    const feedbackCount = await Feedback.countDocuments({ ownerId });

    // ⭐ POPULAR DISH — All Time Highest Selling
    const allOrders = await Order.find({ ownerId }).populate("items.itemId");

    let popularDish = "No orders yet";

    if (allOrders.length > 0) {
      const totalDishSales = {};

      allOrders.forEach((order) => {
        order.items.forEach((i) => {
          if (!i.itemId) return;

          const name = i.itemId.productName;
          const qty = i.quantity;

          totalDishSales[name] = (totalDishSales[name] || 0) + qty;
        });
      });

      popularDish = Object.keys(totalDishSales).reduce((a, b) =>
        totalDishSales[a] > totalDishSales[b] ? a : b
      );
    }

    return res.send({
      code: 200,
      message: "Dashboard Stats Loaded",
      data: {
        totalItems,
        todaysOrdersCount,
        feedbackCount,
        popularDish,
      },
    });
  } catch (error) {
    console.log(error);
    return res.send({
      code: 500,
      message: "Server error",
    });
  }
});

export default router;
