import axios from "axios";

export const addToCartApi = async (userId, itemId, quantity) => {
  return axios.post("http://localhost:5000/api/cart/add", {
    userId,
    itemId,
    quantity,
  });
};
