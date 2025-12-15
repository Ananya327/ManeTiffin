import { Router } from "express";
import Item from "../model/ItemModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.delete("/delete-item/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Item.findByIdAndDelete(id);

    if (!deleted) {
      return send(res, setErrmsg(RESPONSE.NOT_FOUND, "Item not found"));
    }

    return send(res, RESPONSE.SUCCESS, {
      message: "Item deleted successfully",
    });
  } catch (err) {
    console.log("Delete Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
