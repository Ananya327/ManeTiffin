import Item from "../model/ItemModel.js";
import Owner from "../model/ownerModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

// 🔍 SEARCH ITEMS (food + ownerName)
export const searchItems = async (req, res) => {
  try {
    const { query } = req.query; // text from frontend

    if (!query) {
      return send(res, setErrmsg(RESPONSE.REQURIED, "Search query"));
    }

    const searchRegex = new RegExp(query, "i");

    // 1️⃣ find items by productName OR description
    let items = await Item.find({
      $or: [{ productName: searchRegex }, { description: searchRegex }],
    }).lean();

    // 2️⃣ fetch owner name to match restaurant name
    const owners = await Owner.find({
      username: searchRegex,
    });

    if (owners.length > 0) {
      const ownerIds = owners.map((o) => o._id);

      const ownerItems = await Item.find({
        ownerId: { $in: ownerIds },
      }).lean();

      items = [...items, ...ownerItems];
    }

    // 3️⃣ remove duplicates
    items = [...new Map(items.map((item) => [item._id, item])).values()];

    if (!items.length) {
      return send(res, setErrmsg(RESPONSE.NOOWner, "No matching items"));
    }

    // 4️⃣ attach tiffin home name
    const finalData = await Promise.all(
      items.map(async (item) => {
        const owner = await Owner.findById(item.ownerId).select("username");
        return {
          ...item,
          ownerName: owner?.username || "Unknown",
        };
      })
    );

    return send(res, RESPONSE.SUCCESS, { items: finalData });
  } catch (error) {
    console.error(error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
};
