import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Owner",
    required: true,
  },
  productName: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  popularity: { type: Number, default: 0 },
  image: { type: String, required: true },

  // ⭐ Correct stock field
  inStock: {
    type: Boolean,
    default: true,
  },
});

export default mongoose.model("Item", itemSchema);
